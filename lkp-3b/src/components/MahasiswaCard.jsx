function MahasiswaCard({ nama, nim, prodi }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>
      <p>Prodi: {prodi}</p>
    </div>
  );
}

export default MahasiswaCard;