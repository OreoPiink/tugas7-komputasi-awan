# Tugas 6 | Komputasi Awan

Backend Express menampilkan penghitung kunjungan yang disimpan di Redis. Compose
menjalankan layanan `web`, `db` (Redis dengan volume persisten), dan `tunnel`
(Cloudflare Tunnel).

## Konfigurasi dan jalankan

1. Salin `.env.example` menjadi `.env`.
2. Isi `DOCKERHUB_USERNAME` dengan username Docker Hub Anda dan
   `TUNNEL_TOKEN` dengan token tunnel Cloudflare yang sudah dikonfigurasi agar
   hostname publik diarahkan ke `http://web:3000`.
3. Jalankan `docker compose up -d --build`, lalu verifikasi dengan
   `docker compose ps`. Aplikasi lokal tersedia di `http://localhost:3000`.

Jangan masukkan `.env` ke laporan atau unggah ke repositori.

## Tag dan push image

```powershell
docker login
docker compose build web
docker push username_dockerhub_anda/tugas6-web:latest
```

Ganti username contoh dengan username pada `.env`. Setelah push, repository
publik dapat dibuka di `https://hub.docker.com/r/username_dockerhub_anda/tugas6-web`.

## Uji persistensi

Buka URL publik dari Cloudflare Tunnel dan catat nilai kunjungannya. Jalankan
`docker compose down`, kemudian `docker compose up -d`. Buka kembali URL;
penghitung berlanjut karena data Redis disimpan dalam named volume `redis_data`.
Jangan gunakan `docker compose down -v`, karena opsi `-v` menghapus volume.

## Bukti untuk laporan

Ambil tangkapan layar struktur folder, isi `src/server.js`, `package.json`,
`.dockerignore`, `Dockerfile`, terminal saat push sukses, halaman Docker Hub,
isi `docker-compose.yml`, keluaran `docker compose up -d` dan `docker compose ps`,
URL publik, serta nilai penghitung sebelum dan sesudah restart. Rekam demo live
dan masukkan tautannya ke laporan. Sesuaikan nama, student ID, dan URL image
publik Anda sebelum mengumpulkan.

## CI/CD GitHub Actions (Tugas 7)

Unggah kode proyek ke repositori GitHub pada branch `main`. Di **Settings >
Secrets and variables > Actions**, tambahkan repository secrets
`DOCKERHUB_USERNAME` dan `DOCKERHUB_TOKEN`. Token harus dibuat dari Docker Hub;
jangan menyimpan atau menampilkan nilainya di kode, log, maupun screenshot.

Workflow `.github/workflows/docker-ci.yml` berjalan setiap kali ada push ke
`main` dan membangun lalu mengunggah image
`<DOCKERHUB_USERNAME>/tugas6-web:latest` ke Docker Hub. Perubahan judul halaman
ke Tugas 7 di `src/server.js` dapat digunakan untuk menguji pemicu otomatis.
