# Tugas 7 | Komputasi Awan

Proyek ini melanjutkan backend Tugas 6: Express menampilkan penghitung kunjungan
yang disimpan di Redis. Docker Compose menjalankan layanan `web`, `db` (Redis
dengan volume persisten), dan `tunnel` (Cloudflare Tunnel).

## Konfigurasi dan jalankan

1. Salin `.env.example` menjadi `.env`.
2. Isi `DOCKERHUB_USERNAME` dengan username Docker Hub Anda dan
   `TUNNEL_TOKEN` dengan token tunnel Cloudflare yang sudah dikonfigurasi agar
   hostname publik diarahkan ke `http://web:3000`.
3. Jalankan `docker compose up -d --build`, lalu verifikasi dengan
   `docker compose ps`. Akses aplikasi melalui hostname publik Cloudflare Tunnel.

Layanan `web` mendengarkan pada port 3000 di dalam jaringan Compose, tetapi
port tersebut tidak dipublikasikan ke host.

Jangan masukkan `.env` ke laporan atau unggah ke repositori.

## Push image manual (Tugas 6)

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

Unggah kode proyek ke repositori GitHub publik pada branch `main`. Di
**Settings > Secrets and variables > Actions**, tambahkan repository secrets:

- `DOCKERHUB_USERNAME`: username Docker Hub.
- `DOCKERHUB_TOKEN`: Docker Hub access token dengan izin repository **Read &
  Write**.

Workflow `.github/workflows/docker-ci.yml` berjalan saat ada push ke `main`.
Workflow melakukan checkout kode, login ke Docker Hub menggunakan kedua
secrets, lalu membangun dan mengunggah
`<DOCKERHUB_USERNAME>/tugas6-web:latest`. Perubahan judul halaman ke Tugas 7 di
`src/server.js` menjadi perubahan kecil untuk menguji pemicu otomatis.

### Bukti Tugas 7

Masukkan bukti berikut ke dalam satu laporan PDF atau dokumen:

- Halaman utama repositori GitHub yang memperlihatkan daftar file dan branch
  `main`.
- Daftar Actions secrets yang memperlihatkan nama
  `DOCKERHUB_USERNAME` dan `DOCKERHUB_TOKEN` saja. Jangan tampilkan nilainya.
- Isi workflow YAML dan file tersebut terlihat di `.github/workflows/`.
- Tab Actions yang menunjukkan workflow berhasil.
- Halaman Docker Hub yang menunjukkan image dan waktu pembaruan terbaru.
- Tautan video pengujian CI/CD, sesuai instruksi pengumpulan.

Cantumkan juga nama, student ID, URL image Docker Hub, dan URL repositori GitHub.
