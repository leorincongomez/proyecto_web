import { Link } from "react-router-dom";
import usuarios from "../data/usuarios";

export default function Home() {
  const calcularIMC = (peso, altura) => (peso / (altura * altura)).toFixed(1);

  return (
    <div
      className="vh-100 d-flex flex-column align-items-center justify-content-start pt-5"
      style={{
        background:
          "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1400&q=80') center/cover no-repeat",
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
        <h1 className="fw-bold mb-0">🏋️ Power Gains</h1>
        <p className="opacity-75">Monitorea tu progreso. Mejora cada día.</p>
      </div>

      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "90%",
          maxWidth: "900px",
          background: "rgba(255, 255, 255, 0.08)",
          borderRadius: "20px",
          backdropFilter: "blur(10px)",
        }}
      >
        <h4 className="text-center mb-3 text-light">Usuarios registrados</h4>
        <p className="text-center text-secondary mb-4">
          Datos simulados de MongoDB para demostración
        </p>

        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0 rounded">
            <thead
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,75,43,0.9), rgba(255,65,108,0.9))",
              }}
            >
              <tr>
                <th>Nombre</th>
                <th>Peso (kg)</th>
                <th>Altura (m)</th>
                <th>Grasa (%)</th>
                <th>IMC</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id_usuario}>
                  <td>{u.nombre_usuario}</td>
                  <td>{u.peso_kg}</td>
                  <td>{u.estatura_mts}</td>
                  <td>{u.porcentaje_grasa}</td>
                  <td>{calcularIMC(u.peso_kg, u.estatura_mts)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center mt-4">
          <Link
            to="/resultados"
            className="btn fw-bold me-3"
            style={{
              background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              padding: "10px 20px",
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
            Ver Resultados
          </Link>

          <Link
            to="/rutinas"
            className="btn fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              padding: "10px 20px",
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
            Ver Rutinas
          </Link>
        </div>
      </div>
    </div>
  );
}