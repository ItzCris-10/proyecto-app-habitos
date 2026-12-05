/* Componente principal: coordina las vistas, sincroniza la base local con useEffect, muestra toasts y gestiona la sesión. */

import { useEffect, useState } from "react";
import { cargarDb, guardarDb } from "./utils/auth";
import Mascota from "./components/Mascota";
import Bienvenida from "./pages/Bienvenida";
import Registro from "./pages/Registro";
import Login from "./pages/Login";

export default function App() {
  const [db, setDb] = useState(() => cargarDb());
  const [vista, setVista] = useState(() =>
    db.session && db.users.some((u) => u.id === db.session) ? "inicio" : "welcome"
  );
  const [mensajeLogin, setMensajeLogin] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    guardarDb(db);
  }, [db]);

  const mostrarToast = (texto) => {
    setToast(texto);
    setTimeout(() => setToast(""), 2600);
  };

  const usuarioActivo = db.users.find((u) => u.id === db.session);

  const manejarRegistro = (nuevoUsuario) => {
    setDb((prev) => ({ ...prev, users: [...prev.users, nuevoUsuario] }));
    setMensajeLogin("¡Registro exitoso! Ya puedes iniciar sesión.");
    setVista("login");
    mostrarToast("¡Registro exitoso! 🎉");
  };

  const manejarLogin = (usuario) => {
    setDb((prev) => ({ ...prev, session: usuario.id }));
    setMensajeLogin("");
    setVista("inicio");
    mostrarToast(`¡Hola de nuevo, ${usuario.name.split(" ")[0]}!`);
  };

  const cerrarSesion = () => {
    setDb((prev) => ({ ...prev, session: null }));
    setVista("welcome");
  };

  return (
    <div id="app">
      <div id="toast" className={toast ? "show" : ""}>
        {toast}
      </div>

      {vista === "welcome" && (
        <Bienvenida
          onIrARegistro={() => setVista("register")}
          onIrALogin={() => {
            setMensajeLogin("");
            setVista("login");
          }}
        />
      )}

      {vista === "register" && (
        <Registro
          usuarios={db.users}
          onRegistrarUsuario={manejarRegistro}
          onVolver={() => setVista("welcome")}
          onIrALogin={() => setVista("login")}
        />
      )}

      {vista === "login" && (
        <Login
          usuarios={db.users}
          mensajeExito={mensajeLogin}
          onLoginExitoso={manejarLogin}
          onVolver={() => setVista("welcome")}
          onIrARegistro={() => {
            setMensajeLogin("");
            setVista("register");
          }}
        />
      )}

      {vista === "inicio" && usuarioActivo && (
        <div className="hero center">
          <Mascota size={110} />
          <h2 style={{ marginTop: "12px" }}>
            ¡Bienvenido, {usuarioActivo.name}!
          </h2>
          <p className="mut" style={{ margin: "8px 0 24px" }}>
            Sesión iniciada con: {usuarioActivo.email}
          </p>
          <button className="btn alt" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}