function FormFeedback({
  feedback,
  handleFeedback,
  submitFeedback,
  resetFeedback,
  hasil,
}) {
  return (
    <section className="form-card">
      <h2>Form Kritik dan Saran</h2>
      <form onSubmit={submitFeedback}>
        <label htmlFor="namaFeedback">Nama</label>
        <input
          id="namaFeedback"
          name="nama"
          type="text"
          autoComplete="name"
          value={feedback.nama}
          onChange={handleFeedback}
          required
        />

        <label htmlFor="penilaian">Penilaian Layanan</label>
        <select
          id="penilaian"
          name="penilaian"
          value={feedback.penilaian}
          onChange={handleFeedback}
          required
        >
          <option value="">Pilih Penilaian</option>
          <option value="Sangat Baik">Sangat Baik</option>
          <option value="Baik">Baik</option>
          <option value="Cukup">Cukup</option>
          <option value="Kurang">Kurang</option>
        </select>

        <label htmlFor="pesan">Kritik dan Saran</label>
        <textarea
          id="pesan"
          name="pesan"
          value={feedback.pesan}
          onChange={handleFeedback}
          rows="4"
          required
        />

        <div className="button-group">
          <button type="submit">Kirim Feedback</button>
          <button type="button" onClick={resetFeedback}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Kritik dan Saran</h3>
          <p>Nama: {hasil.nama}</p>
          <p>Penilaian Layanan: {hasil.penilaian}</p>
          <p>Kritik dan Saran: {hasil.pesan}</p>
        </div>
      )}
    </section>
  );
}

export default FormFeedback;
