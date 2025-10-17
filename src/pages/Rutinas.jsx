import { useState } from "react";
import { Link } from "react-router-dom";

export default function Rutinas() {
  const [rutinas, setRutinas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [series, setSeries] = useState("");
  const [reps, setReps] = useState("");

  const agregarRutina = (e) => {
    e.preventDefault();
    setRutinas([...rutinas, { nombre, series, reps }]);
    setNombre("");
    setSeries("");
    setReps("");
  };

  return (
    <div
      className="vh-100 d-flex flex-column align-items-center justify-content-start pt-5"
      style={{
        background:
          "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1599058917212-d750089bc07a?auto=format&fit=crop&w=1400&q=80') center/cover no-repeat",
        color: "white",
        fontFamily: "'Poppins', sans-serif",
        overflowY: "auto",
      }}
    >
      <div
        className="text-center mb-4"
        style={{
          background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        <h1 className="fw-bold mb-0">🏋️‍♂️ Crea tu Rutina</h1>
        <p className="opacity-75">Diseña tu entrenamiento personalizado</p>
      </div>

      <div
        className="card shadow-lg border-0 p-4 mb-4"
        style={{
          width: "90%",
          maxWidth: "600px",
          background: "rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          backdropFilter: "blur(10px)",
        }}
      >
        <h4 className="text-center mb-3 text-light">Agregar nuevo ejercicio</h4>
        <form onSubmit={agregarRutina}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nombre del ejercicio</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej: Press de banca"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ccc",
                background: "rgba(255,255,255,0.1)",
                color: "white",
              }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Series</label>
            <input
              type="number"
              className="form-control"
              placeholder="Ej: 4"
              value={series}
              onChange={(e) => setSeries(e.target.value)}
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ccc",
                background: "rgba(255,255,255,0.1)",
                color: "white",
              }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Repeticiones</label>
            <input
              type="number"
              className="form-control"
              placeholder="Ej: 10"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              required
              style={{
                borderRadius: "10px",
                border: "1px solid #ccc",
                background: "rgba(255,255,255,0.1)",
                color: "white",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              padding: "10px",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            Guardar Rutina
          </button>
        </form>
      </div>

      <div
        className="d-flex flex-column align-items-center"
        style={{ width: "90%", maxWidth: "600px" }}
      >
        {rutinas.map((r, i) => (
          <div
            key={i}
            className="card p-3 mt-3 w-100 text-light shadow-sm"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              borderRadius: "15px",
              backdropFilter: "blur(8px)",
              borderLeft: "5px solid #ff4b2b",
            }}
          >
            <strong className="fs-5">{r.nombre}</strong>
            <p className="mb-0">
              {r.series} series x {r.reps} repeticiones
            </p>
          </div>
        ))}
      </div>

      <Link
        to="/home"
        className="btn fw-bold mt-5 mb-5"
        style={{
          background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
          border: "none",
          borderRadius: "10px",
          color: "#fff",
          padding: "10px 25px",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.05)";
          e.target.style.boxShadow = "0 0 20px rgba(255,65,108,0.5)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "none";
        }}
      >
        ← Volver al Inicio
      </Link>
    </div>
  );
}