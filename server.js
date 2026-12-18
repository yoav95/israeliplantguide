import http from "node:http";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT || 5173);
const maxImageSize = 5 * 1024 * 1024;
const uploadRoute = /^\/images\/uploads\/([a-f0-9-]{36}\.(jpg|png|gif|webp))$/;
const imageTypes = { jpg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp" };
const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/create.html", ["create.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/plants.js", ["plants.js", "text/javascript; charset=utf-8"]],
  ["/plants.json", ["plants.json", "application/json; charset=utf-8"]],
  ["/create.js", ["create.js", "text/javascript; charset=utf-8"]],
  ["/plant-storage.js", ["plant-storage.js", "text/javascript; charset=utf-8"]],
  ["/image-store.js", ["image-store.js", "text/javascript; charset=utf-8"]],
  ["/auth.js", ["auth.js", "text/javascript; charset=utf-8"]],
  ["/auth-ui.js", ["auth-ui.js", "text/javascript; charset=utf-8"]],
  ["/firebase-config.js", ["firebase-config.js", "text/javascript; charset=utf-8"]],
]);

function imageExtension(data) {
  if (data.length >= 3 && data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (data.length >= 6 && ["GIF87a", "GIF89a"].includes(data.toString("ascii", 0, 6))) return "gif";
  if (data.length >= 12 && data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

export function createPlantServer(imageDirectory = fileURLToPath(new URL("images/uploads/", import.meta.url))) {
  const server = http.createServer(async (request, response) => {
    const route = new URL(request.url, "http://localhost").pathname;
    const upload = route.match(uploadRoute);
    const isMutation = (route === "/api/images" && request.method === "POST") || (upload && request.method === "DELETE");

    if (isMutation) {
      const host = request.headers.host;
      const serverPort = server.address().port;
      if (![ `127.0.0.1:${serverPort}`, `localhost:${serverPort}` ].includes(host) ||
          request.headers.origin !== `http://${host}`) {
        response.writeHead(403, { "Content-Type": "text/plain" }).end("Forbidden");
        return;
      }
    }

    if (route === "/api/images" && request.method === "POST") {
      if (request.headers["content-type"] !== "application/octet-stream") {
        response.writeHead(415, { "Content-Type": "text/plain" }).end("Unsupported content type");
        return;
      }
      if (Number(request.headers["content-length"]) > maxImageSize) {
        request.resume();
        response.writeHead(413, { "Content-Type": "text/plain" }).end("Image too large");
        return;
      }
      try {
        let size = 0;
        const chunks = [];
        for await (const chunk of request) {
          size += chunk.length;
          if (size <= maxImageSize) chunks.push(chunk);
        }
        if (size > maxImageSize) {
          response.writeHead(413, { "Content-Type": "text/plain" }).end("Image too large");
          return;
        }
        const data = Buffer.concat(chunks);
        const extension = imageExtension(data);
        if (!extension) {
          response.writeHead(415, { "Content-Type": "text/plain" }).end("Unsupported image");
          return;
        }
        const filename = `${randomUUID()}.${extension}`;
        await mkdir(imageDirectory, { recursive: true });
        await writeFile(join(imageDirectory, filename), data, { flag: "wx" });
        response.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ path: `/images/uploads/${filename}` }));
      } catch (error) {
        console.error("Unable to save image:", error);
        response.writeHead(500, { "Content-Type": "text/plain" }).end("Unable to save image");
      }
      return;
    }

    if (upload && request.method === "DELETE") {
      try {
        await unlink(join(imageDirectory, upload[1]));
        response.writeHead(204).end();
      } catch (error) {
        if (error.code === "ENOENT") response.writeHead(404).end();
        else {
          console.error("Unable to remove uploaded image:", error);
          response.writeHead(500, { "Content-Type": "text/plain" }).end("Unable to remove image");
        }
      }
      return;
    }

    if (route === "/favicon.ico") {
      response.writeHead(204).end();
      return;
    }
    const file = files.get(route);
    if (!file && !upload) {
      response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      return;
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: upload ? "GET, HEAD, DELETE" : "GET, HEAD" }).end("Method not allowed");
      return;
    }
    try {
      const content = await readFile(upload ? join(imageDirectory, upload[1]) : fileURLToPath(new URL(file[0], import.meta.url)));
      response.writeHead(200, {
        "Content-Type": upload ? imageTypes[upload[2]] : file[1],
        "X-Content-Type-Options": "nosniff",
      });
      response.end(request.method === "HEAD" ? undefined : content);
    } catch (error) {
      if (upload && error.code === "ENOENT") response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
      else {
        console.error(`Unable to serve ${route}:`, error);
        response.writeHead(500, { "Content-Type": "text/plain" }).end("Unable to load this page");
      }
    }
  });
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const server = createPlantServer();
  server.on("error", (error) => {
    console.error("Could not start the plant guide:", error.message);
    process.exitCode = 1;
  });
  server.listen(port, "127.0.0.1", () => console.log(`Plant guide ready at http://127.0.0.1:${port}`));
}
