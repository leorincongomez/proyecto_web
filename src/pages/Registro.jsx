import { useNavigate } from "react-router-dom";

export default function Registro() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Usuario registrado con éxito (simulado)");
    navigate("/");
  };

  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ width: "400px" }}>
        <h5 className="text-center mb-3">Registro de Usuario</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nombre completo</label>
            <input type="text" className="form-control" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-control" required />
          </div>
          <button type="submit" className="btn btn-success w-100">Registrarse</button>
          <p className="text-center mt-3">
            ¿Ya tienes cuenta?{" "}
            <a href="/" className="text-decoration-none">Inicia sesión</a>
          </p>
        </form>
      </div>
    </div>
  );
}