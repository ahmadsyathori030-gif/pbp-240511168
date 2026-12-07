import { useState } from 'react';
import MahasiswaCard from './components/MahasiswaCard';

function App() {
  // 1. State untuk menyimpan daftar mahasiswa (data awal)
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    { id: 1, nama: "Budi Santoso", nim: "2024001", prodi: "Informatika" },
    { id: 2, nama: "Siti Aminah", nim: "2024002", prodi: "Sistem Informasi" }
  ]);

  // 2. State untuk menyimpan nilai input dari form
  const [inputNama, setInputNama] = useState("");
  const [inputNim, setInputNim] = useState("");
  const [inputProdi, setInputProdi] = useState("");

  // 3. Fungsi Event Handler saat tombol "Tambah" diklik
  const handleTambah = (e) => {
    e.preventDefault(); // Mencegah halaman refresh saat form disubmit

    // Validasi sederhana: pastikan tidak ada input yang kosong
    if (!inputNama || !inputNim || !inputProdi) {
      alert("Semua kolom harus diisi!");
      return;
    }

    // Membuat objek mahasiswa baru
    const mahasiswaBaru = {
      id: Date.now(), // Gunakan timestamp sebagai ID unik
      nama: inputNama,
      nim: inputNim,
      prodi: inputProdi
    };

    // Update state: gabungkan data lama dengan data baru
    setDaftarMahasiswa([...daftarMahasiswa, mahasiswaBaru]);

    // Kosongkan form setelah ditambahkan
    setInputNama("");
    setInputNim("");
    setInputProdi("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Daftar Mahasiswa</h1>

      {/* Form Input */}
      <form onSubmit={handleTambah} style={{ marginBottom: "20px" }}>
        <input 
          type="text" 
          placeholder="Nama" 
          value={inputNama} 
          onChange={(e) => setInputNama(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="NIM" 
          value={inputNim} 
          onChange={(e) => setInputNim(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Prodi" 
          value={inputProdi} 
          onChange={(e) => setInputProdi(e.target.value)} 
        />
        <button type="submit">Tambah Mahasiswa</button>
      </form>

      {/* Render daftar mahasiswa menggunakan .map() */}
      <div className="list-mahasiswa">
        {daftarMahasiswa.map((mhs) => (
          <MahasiswaCard 
            key={mhs.id} 
            nama={mhs.nama} 
            nim={mhs.nim} 
            prodi={mhs.prodi} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;