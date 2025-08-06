# WebSocket Sederhana dengan Node.js

Ini adalah project WebSocket sederhana yang menggunakan Node.js untuk komunikasi antara server dan klien.

## Prasyarat

Sebelum menjalankan project ini, pastikan Anda memiliki hal-hal berikut:

- **Node.js** sudah terinstall. Jika belum, Anda bisa mengunduhnya di [Node.js](https://nodejs.org/).

## Langkah-langkah

1. **Clone Repository** atau **Download Project**

   Jika Anda belum mengunduh project ini, Anda dapat meng-clone repository ini atau mengunduhnya.

   ```bash
   git clone <URL_REPOSITORY>
   cd <nama_folder_project>
   ```

2. **Instalasi Dependensi**

   Setelah berada di dalam folder project, jalankan perintah berikut untuk menginstal semua dependensi yang dibutuhkan oleh project.

   ```bash
   npm install
   ```

3. **Menjalankan Server WebSocket**

   Setelah semua dependensi terinstal, Anda dapat menjalankan server WebSocket dengan perintah:

   ```bash
   node <nama_file_server>.js
   ```

   Biasanya file server berada di dalam file dengan nama seperti `server.js` atau `app.js`, pastikan Anda mengganti `<nama_file_server>` dengan nama file server yang ada di project Anda.

4. **Menjalankan Klien WebSocket**

   Untuk menguji WebSocket, Anda bisa membuka file HTML atau JavaScript yang berfungsi sebagai klien untuk berkomunikasi dengan server.

   Jika Anda menggunakan HTML, buka file HTML tersebut di browser. Jika menggunakan JavaScript, Anda bisa menjalankannya menggunakan Node.js dengan perintah:

   ```bash
   node <nama_file_klien>.js
   ```

   Pastikan `<nama_file_klien>` diganti dengan nama file yang sesuai.

## Contoh Penggunaan

- Server akan berjalan di port `8080` secara default, pastikan Anda membuka klien dan menghubungkannya ke `ws://localhost:8080`.
- Klien dapat mengirimkan pesan ke server, dan server akan membalas pesan tersebut.

## Catatan

- Jika Anda ingin mengubah port atau konfigurasi lainnya, silakan edit file server sesuai kebutuhan Anda.
- Pastikan koneksi internet Anda stabil untuk menghindari masalah komunikasi antara server dan klien.

---

Semoga ini membantu untuk menjalankan project WebSocket sederhana Anda menggunakan Node.js! 😊
