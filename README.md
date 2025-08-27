# 🎥 Video to GIF Converter FFMPEG

Aplikasi sederhana untuk mengubah **video menjadi GIF** menggunakan **React** di frontend dan **Node.js (Express) + ffmpeg** di backend.

---

## 🚀 Fitur

- Upload video dari browser (React).
- Kirim video ke server backend.
- Konversi video ke GIF menggunakan **ffmpeg**.
- Download hasil GIF.

---

## 🛠️ Teknologi

- **Frontend:** React (Create React App / Vite)
- **Backend:** Node.js + Express
- **Library:** Multer (untuk upload file), child_process (untuk eksekusi ffmpeg)
- **Dependency eksternal:** ffmpeg (harus di-install di sistem)

---

## 🔧 Instalasi

1. Clone repo ini:
   ```bash
   git clone https://github.com/christofelkev/video-to-gif-ffmpeg.git
   cd video-to-gif-ffmpeg
   ```
2. Install dependencies:

   ```bash
    Copy code
    npm install
   ```

3. Install FFmpeg:

Download di ffmpeg.org atau Gyan.dev Builds.

Ekstrak ke folder, misalnya C:\ffmpeg.

Tambahkan path C:\ffmpeg\bin ke Environment Variables → Path.

4. Cek instalasi:

```bash

ffmpeg -version
```
