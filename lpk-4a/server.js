const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk membaca data berformat JSON dari request body
app.use(express.json());

// Route dasar (Endpoint pertama)
app.get('/', (req, res) => {
  res.send('Hello, ini adalah server Express.js pertama saya!');
});

// Data dummy (sebagai pengganti database)
let mahasiswa = [
  { id: 1, nama: "Ahmad", jurusan: "Informatika" },
  { id: 2, nama: "Budi", jurusan: "Sistem Informasi" }
];

// GET: Ambil semua data mahasiswa
app.get('/api/mahasiswa', (req, res) => {
  res.json(mahasiswa);
});

// POST: Tambah data mahasiswa baru
app.post('/api/mahasiswa', (req, res) => {
  const dataBaru = {
    id: mahasiswa.length + 1,
    nama: req.body.nama,
    jurusan: req.body.jurusan
  };
  mahasiswa.push(dataBaru);
  res.status(201).json({ pesan: "Data berhasil ditambahkan", data: dataBaru });
});
// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});