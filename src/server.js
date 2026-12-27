const express = require("express");
const { createClient } = require("redis");

const app = express();
const port = Number(process.env.PORT) || 3000;
const redis = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379"
});

redis.on("error", (error) => {
  console.error("Redis connection error:", error);
});

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.get("/", async (_request, response) => {
  try {
    const visits = await redis.incr("visits");
    response
      .status(200)
      .type("html")
      .send(`<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tugas 7 - Komputasi Awan</title>
  </head>
  <body>
    <main>
      <h1>Tugas 7 | Komputasi Awan</h1>
      <p>Aplikasi backend berjalan dengan Docker, Express, dan Redis.</p>
      <p>Total kunjungan: <strong>${visits}</strong></p>
      <p>Segarkan halaman untuk menambah penghitung. Nilainya disimpan di Redis.</p>
    </main>
  </body>
</html>`);
  } catch (error) {
    console.error("Failed to load visit counter:", error);
    response.status(503).type("text").send("Database belum tersedia.");
  }
});

async function start() {
  await redis.connect();
  app.listen(port, "0.0.0.0", () => {
    console.log(`Web server listening on port ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start web server:", error);
  process.exitCode = 1;
});
