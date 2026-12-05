/* Pantalla inicial de Brotito con la mascota y los botones para navegar a Registro o Inicio de sesión. */

import Mascota from "../components/Mascota";

export default function Bienvenida({ onIrARegistro, onIrALogin }) {
  return (
    <div className="hero center">
      <Mascota size={150} />
      <h1 style={{ marginTop: "8px" }}>Brotito</h1>
      <p className="mut" style={{ margin: "6px 0 28px" }}>
        Haz crecer tus hábitos, un día a la vez 🌱
      </p>
      <button className="btn" onClick={onIrARegistro}>
        Crear cuenta
      </button>
      <div style={{ height: "12px" }} />
      <button className="btn alt" onClick={onIrALogin}>
        Iniciar sesión
      </button>
    </div>
  );
}