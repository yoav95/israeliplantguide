import test from "node:test";
import assert from "node:assert/strict";
import { deleteFirebaseImage, detectImageType, downloadImage, fetchFirebaseImage, isFirebaseImage, uploadFirebaseImage } from "./image-store.js";

test("uploads, reads and deletes images through Firestore with the editor's token", async () => {
  const data = Uint8Array.from({ length: 20000 }, (_, index) => index % 256);
  const requests = [];
  let stored;
  const ref = await uploadFirebaseImage(new Blob([data]), "token", async (url, options) => {
    requests.push([url, options]);
    stored = options.body;
    return new Response("{}");
  });
  assert.ok(isFirebaseImage(ref));
  const id = ref.split(":")[1];
  assert.equal(new URL(requests[0][0]).searchParams.get("documentId"), id);
  assert.equal(requests[0][1].headers.Authorization, "Bearer token");
  const loaded = await fetchFirebaseImage(ref, async (url) => {
    assert.ok(new URL(url).pathname.endsWith(`/documents/images/${id}`));
    return new Response(stored);
  });
  assert.equal(loaded.type, "image/jpeg");
  assert.deepEqual(new Uint8Array(await loaded.arrayBuffer()), data);
  await deleteFirebaseImage(ref, "token", async (url, options) => {
    assert.equal(options.method, "DELETE");
    return new Response("{}");
  });
  const denied = async () => new Response("denied", { status: 403 });
  await assert.rejects(() => uploadFirebaseImage(new Blob([data]), "token", denied), /403/);
  await assert.rejects(() => fetchFirebaseImage(ref, denied), /403/);
  await assert.rejects(() => fetchFirebaseImage("firebase-image:../x", denied), /Invalid/);
});

test("image links must be reachable HTTPS addresses within the size limit", async () => {
  const unused = async () => assert.fail("must not be requested");
  for (const address of ["plant.jpg", "http://example.com/a.jpg", "data:image/png;base64,AA", "javascript:alert(1)"]) {
    await assert.rejects(() => downloadImage(address, unused), { code: "invalid-url" });
  }
  const address = "https://example.com/a.jpg";
  assert.equal((await downloadImage(address, async () => new Response("image"))).size, 5);
  await assert.rejects(() => downloadImage(address, async () => { throw new TypeError("Failed to fetch"); }), { code: "download-failed" });
  await assert.rejects(() => downloadImage(address, async () => new Response("", { status: 404 })), { code: "download-failed" });
  await assert.rejects(() => downloadImage(address, async () => new Response("", { headers: { "Content-Length": "99999999" } })), { code: "too-large" });
});

test("image types are detected from content", () => {
  const type = (text) => detectImageType(Uint8Array.from(text, (char) => char.charCodeAt(0)));
  assert.equal(type("\xff\xd8\xff\xe0"), "image/jpeg");
  assert.equal(type("\x89PNG\r\n\x1a\n"), "image/png");
  assert.equal(type("GIF89a"), "image/gif");
  assert.equal(type("RIFF1234WEBP"), "image/webp");
  assert.equal(type("<html>"), null);
  assert.equal(type(""), null);
});
