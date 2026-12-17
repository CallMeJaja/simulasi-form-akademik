function FormSurat({ surat, handleSurat, submitSurat, resetSurat, hasil }) {
  return (
    <section className="form-card">
      <h2>Form Pengajuan Surat</h2>
      <form onSubmit={submitSurat}>
        <label htmlFor="namaSurat">Nama</label>
        <input
          id="namaSurat"
          name="nama"
          type="text"
          autoComplete="name"
          value={surat.nama}
          onChange={handleSurat}
          required
        />

        <label htmlFor="jenisSurat">Jenis Surat</label>
        <select
          id="jenisSurat"
          name="jenisSurat"
          value={surat.jenisSurat}
          onChange={handleSurat}
          required
        >
          <option value="">Pilih Jenis Surat</option>
          <option value="Surat Keterangan Mahasiswa">
            Surat Keterangan Mahasiswa
          </option>
          <option value="Surat Izin">Surat Izin</option>
          <option value="Surat Rekomendasi">Surat Rekomendasi</option>
          <option value="Surat Keterangan Lulus">Surat Keterangan Lulus</option>
          <option value="Lainnya">Lainnya</option>
        </select>

        <label htmlFor="tanggal">Tanggal Pengajuan</label>
        <input
          id="tanggal"
          name="tanggal"
          type="date"
          value={surat.tanggal}
          onChange={handleSurat}
          required
        />

        <label htmlFor="keperluan">Keperluan</label>
        <textarea
          id="keperluan"
          name="keperluan"
          value={surat.keperluan}
          onChange={handleSurat}
          rows="4"
          required
        />

        <div className="button-group">
          <button type="submit">Ajukan Surat</button>
          <button type="button" onClick={resetSurat}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Pengajuan Surat</h3>
          <p>Nama: {hasil.nama}</p>
          <p>Jenis Surat: {hasil.jenisSurat}</p>
          <p>Tanggal Pengajuan: {hasil.tanggal}</p>
          <p>Keperluan: {hasil.keperluan}</p>
        </div>
      )}
    </section>
  );
}

export default FormSurat;
