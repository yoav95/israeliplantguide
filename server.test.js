import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createPlantServer } from "./server.js";

test("uploads, serves and cleans up local images while rejecting invalid requests", async () => {
  const directory = await mkdtemp(join(tmpdir(), "plant-guide-images-"));
  const server = createPlantServer(directory);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  const image = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/a9sAAAAASUVORK5CYII=", "base64");
  const upload = (body, extraHeaders = {}) => fetch(`${origin}/api/images`, {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/octet-stream", ...extraHeaders },
    body,
  });
  try {
    assert.equal((await fetch(`${origin}/image-store.js`)).status, 200);
    assert.equal((await upload(image, { Origin: "http://example.com" })).status, 403);
    assert.equal((await upload(Buffer.from("not an image"))).status, 415);
    assert.equal((await upload(Buffer.alloc(5 * 1024 * 1024 + 1))).status, 413);
    const response = await upload(image);
    assert.equal(response.status, 201);
    const { path } = await response.json();
    assert.match(path, /^\/images\/uploads\/[a-f0-9-]{36}\.png$/);
    assert.deepEqual(await readFile(join(directory, path.split("/").at(-1))), image);
    const served = await fetch(`${origin}${path}`);
    assert.equal(served.headers.get("content-type"), "image/png");
    assert.deepEqual(Buffer.from(await served.arrayBuffer()), image);
    assert.equal((await fetch(`${origin}${path}`, { method: "DELETE", headers: { Origin: "http://example.com" } })).status, 403);
    assert.equal((await fetch(`${origin}${path}`, { method: "DELETE", headers: { Origin: origin } })).status, 204);
    assert.equal((await fetch(`${origin}${path}`)).status, 404);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await rm(directory, { recursive: true });
  }
});
