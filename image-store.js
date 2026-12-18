import { firebaseConfig } from "./firebase-config.js";

const refPrefix = "firebase-image:";
const refPattern = /^firebase-image:[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const collectionUrl = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/images`;
const maxSourceSize = 20 * 1024 * 1024;
// Firestore documents are limited to 1 MiB; smaller images also conserve the free download quota.
const maxStoredSize = 400 * 1024;
const downloadTimeout = 30000;
const loadedImages = new Map();

export class ImageError extends Error {
  constructor(code, options) {
    super(`Image error: ${code}`, options);
    this.code = code;
  }
}

export function isFirebaseImage(value) {
  return refPattern.test(value);
}

function documentUrl(ref) {
  if (!isFirebaseImage(ref)) throw new Error("Invalid Firebase image reference");
  return `${collectionUrl}/${ref.slice(refPrefix.length)}?key=${firebaseConfig.apiKey}`;
}

export function detectImageType(bytes) {
  const ascii = (start, end) => String.fromCharCode(...bytes.subarray(start, end));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && ascii(1, 8) === "PNG\r\n\x1a\n") return "image/png";
  if (["GIF87a", "GIF89a"].includes(ascii(0, 6))) return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function downloadImage(address, fetchImpl = fetch) {
  let url;
  try {
    url = new URL(address);
  } catch (error) {
    throw new ImageError("invalid-url", { cause: error });
  }
  if (url.protocol !== "https:") throw new ImageError("invalid-url");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), downloadTimeout);
  try {
    const response = await fetchImpl(url.href, {
      credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal,
    });
    if (!response.ok) throw new ImageError("download-failed");
    if (Number(response.headers.get("content-length")) > maxSourceSize) {
      controller.abort();
      throw new ImageError("too-large");
    }
    return await response.blob();
  } catch (error) {
    // Browsers report a CORS refusal and a network failure identically.
    throw error instanceof ImageError ? error : new ImageError("download-failed", { cause: error });
  } finally {
    clearTimeout(timer);
  }
}

// Resizes and re-encodes as JPEG, so the stored file is always small and free of photo metadata.
export async function prepareImage(source) {
  if (source.size > maxSourceSize) throw new ImageError("too-large");
  const type = detectImageType(new Uint8Array(await source.slice(0, 12).arrayBuffer()));
  if (!type) throw new ImageError("unsupported");
  const url = URL.createObjectURL(source.slice(0, source.size, type));
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new ImageError("unsupported"));
      image.src = url;
    });
    for (const maxSide of [1280, 960, 640]) {
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.85, 0.7, 0.55]) {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
        if (blob && blob.size <= maxStoredSize) return blob;
      }
    }
    throw new ImageError("too-large");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function uploadFirebaseImage(blob, idToken, fetchImpl = fetch) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let index = 0; index < bytes.length; index += 8192) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 8192));
  }
  const id = crypto.randomUUID();
  const response = await fetchImpl(`${collectionUrl}?documentId=${id}&key=${firebaseConfig.apiKey}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${idToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ fields: {
      data: { bytesValue: btoa(binary) },
      contentType: { stringValue: "image/jpeg" },
      createdAt: { timestampValue: new Date().toISOString() },
    } }),
  });
  if (!response.ok) throw new Error(`Firebase image upload failed: ${response.status} ${await response.text()}`);
  return `${refPrefix}${id}`;
}

export async function deleteFirebaseImage(ref, idToken, fetchImpl = fetch) {
  const response = await fetchImpl(documentUrl(ref), {
    method: "DELETE",
    headers: { Authorization: `Bearer ${idToken}` },
  });
  if (!response.ok) throw new Error(`Firebase image deletion failed: ${response.status}`);
}

export async function fetchFirebaseImage(ref, fetchImpl = fetch) {
  const response = await fetchImpl(documentUrl(ref));
  if (!response.ok) throw new Error(`Firebase image load failed: ${response.status}`);
  const { fields } = await response.json();
  const bytes = Uint8Array.from(atob(fields.data.bytesValue), (char) => char.charCodeAt(0));
  return new Blob([bytes], { type: "image/jpeg" });
}

async function loadCachedImage(ref) {
  // Stored images never change, so each browser only needs to spend quota on an image once.
  let cache = null;
  const key = `/firebase-images/${ref.slice(refPrefix.length)}`;
  try {
    cache = await caches.open("plant-guide-images");
    const cached = await cache.match(key);
    if (cached) return await cached.blob();
  } catch (error) {
    console.warn("Image cache is unavailable:", error);
  }
  const blob = await fetchFirebaseImage(ref);
  if (cache) cache.put(key, new Response(blob)).catch((error) => console.warn("Unable to cache image:", error));
  return blob;
}

export function loadFirebaseImageUrl(ref) {
  if (!loadedImages.has(ref)) {
    const loading = loadCachedImage(ref).then((blob) => URL.createObjectURL(blob));
    loading.catch(() => loadedImages.delete(ref));
    loadedImages.set(ref, loading);
  }
  return loadedImages.get(ref);
}
