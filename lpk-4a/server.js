const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk membaca data JSON dari request body (untuk POST)
app.use(express.json());

// Data dummy (simulasi database)
let items = [
  { id: 1, nama: "Laptop" },
  { id: 2, nama: "Mouse" }
];

// 1. GET semua items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// 2. GET item berdasarkan ID
app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ pesan: "Item tidak ditemukan" });
  }
});

// 3. POST untuk menambah item baru
app.post('/api/items', (req, res) => {
  // Validasi sederhana jika body kosong
  if (!req.body.nama) {
    return res.status(400).json({ pesan: "Nama item harus diisi" });
  }

  const itemBaru = {
    id: items.length + 1,
    nama: req.body.nama
  };
  
  items.push(itemBaru);
  res.status(201).json({ pesan: "Item berhasil ditambahkan", data: itemBaru });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});