import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Home from "./pages/Home";
import Resultados from "./pages/Resultados";
import Rutinas from "./pages/Rutinas";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/resultados" element={<Resultados />} />
        <Route path="/rutinas" element={<Rutinas />} />
      </Routes>
    </Router>
  );
}

export default App;