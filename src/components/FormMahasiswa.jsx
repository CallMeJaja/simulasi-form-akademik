function FormMahasiswa({
  mahasiswa,
  handleMahasiswa,
  submitMahasiswa,
  resetMahasiswa,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>Form Data Mahasiswa</h2>
      <form onSubmit={submitMahasiswa}>
        <label htmlFor="nama">Nama</label>
        <input
          id="nama"
          name="nama"
          type="text"
          autoComplete="name"
          value={mahasiswa.nama}
          onChange={handleMahasiswa}
          required
        />

        <label htmlFor="nim">NIM</label>
        <input
          id="nim"
          name="nim"
          type="text"
          autoComplete="off"
          value={mahasiswa.nim}
          onChange={handleMahasiswa}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={mahasiswa.email}
          onChange={handleMahasiswa}
          required
        />

        <label htmlFor="prodi">Program Studi</label>
        <select
          id="prodi"
          name="prodi"
          value={mahasiswa.prodi}
          onChange={handleMahasiswa}
          required
        >
          <option value="">Pilih Program Studi</option>
          <option value="Teknik Informatika">Teknik Informatika</option>
          <option value="Sistem Informasi">Sistem Informasi</option>
          <option value="Teknik Elektro">Teknik Elektro</option>
        </select>

        <fieldset className="radio-group">
          <legend>Jenis Kelamin</legend>
          <label className="radio">
            <input
              type="radio"
              name="gender"
              value="Laki-laki"
              checked={mahasiswa.gender === "Laki-laki"}
              onChange={handleMahasiswa}
              required
            />{" "}
            Laki-laki
          </label>
          <label className="radio">
            <input
              type="radio"
              name="gender"
              value="Perempuan"
              checked={mahasiswa.gender === "Perempuan"}
              onChange={handleMahasiswa}
            />{" "}
            Perempuan
          </label>
        </fieldset>

        <div className="button-group">
          <button type="submit">Simpan</button>
          <button type="button" onClick={resetMahasiswa}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Data Mahasiswa</h3>
          <p>Nama: {hasil.nama}</p>
          <p>NIM: {hasil.nim}</p>
          <p>Email: {hasil.email}</p>
          <p>Program Studi: {hasil.prodi}</p>
          <p>Jenis Kelamin: {hasil.gender}</p>
        </div>
      )}
    </section>
  );
}

export default FormMahasiswa;
