export default function HoroscopeForm({ name, setName, birth, setBirth }) {
  return (
    <section className="card card-form">
      <div className="card-header">
        <h2 className="card-title">Datos de la persona</h2>
        <p className="subtitle">Completa los campos para descubrir tu energia del dia.</p>
      </div>

      <label className="label">Nombre</label>
      <input
        type="text"
        className="input"
        placeholder="Andy"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="label mt">Fecha de nacimiento</label>
      <input
        type="date"
        className="input"
        value={birth}
        onChange={(e) => setBirth(e.target.value)}
      />

      <p className="hint">* El signo se calcula con el dia y mes.</p>
    </section>
  );
}
