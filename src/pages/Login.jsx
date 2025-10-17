import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #262626 100%)",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          width: "380px",
          borderRadius: "20px",
          background:
            "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(50,50,50,0.9))",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 8px 30px rgba(255, 0, 0, 0.2)",
        }}
      >
        {/* Logo e Identidad */}
        <div className="text-center mb-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png"
            alt="Logo"
            style={{ width: "65px", marginBottom: "10px" }}
          />
          <h2
            className="fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff0000, #ff9900)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Power Gains
          </h2>
          <p className="text-muted" style={{ fontSize: "0.9rem" }}>
            Domina tu entrenamiento. Supera tus límites.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-light">Correo</label>
            <input
              type="email"
              className="form-control p-2 bg-dark text-light border-0"
              placeholder="tucorreo@gmail.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              style={{
                borderRadius: "10px",
                boxShadow: "inset 0 0 5px rgba(255,255,255,0.1)",
              }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-light">Contraseña</label>
            <input
              type="password"
              className="form-control p-2 bg-dark text-light border-0"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                borderRadius: "10px",
                boxShadow: "inset 0 0 5px rgba(255,255,255,0.1)",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 mt-3 fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff0000, #ff9900)",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              padding: "10px",
              transition: "all 0.3s ease",
              letterSpacing: "0.5px",
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            💪 Ingresar
          </button>

          <p className="text-center mt-3 mb-0 text-light">
            ¿No tienes cuenta?{" "}
            <a
              href="/registro"
              style={{
                textDecoration: "none",
                color: "#ff9900",
                fontWeight: "bold",
              }}
            >
              Regístrate aquí
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}