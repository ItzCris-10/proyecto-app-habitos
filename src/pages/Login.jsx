/* Módulo de inicio de sesión (HU-RF02): valida credenciales contra los usuarios registrados y da acceso al sistema. */

import { useState } from "react";
import Mascota from "../components/Mascota";
import { hashPassword } from "../utils/auth";

export default function Login({
  usuarios,
  mensajeExito,
  onLoginExitoso,
  onVolver,
  onIrARegistro,
}) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const correoLimpio = correo.trim().toLowerCase();
    const passHash = await hashPassword(password);

    const usuario = usuarios.find(
      (u) => u.email === correoLimpio && u.pass === passHash
    );

    if (!usuario) {
      setError("Credenciales incorrectas. Por favor verifica tus datos.");
      return;
    }

    onLoginExitoso(usuario);
  };

  return (
    <>
      <div className="top">
        <button className="back" type="button" onClick={onVolver}>
          ←
        </button>
        <h2>Iniciar sesión</h2>
      </div>

      <div className="center">
        <Mascota size={90} />
      </div>

      <form className="card" onSubmit={manejarSubmit} noValidate>
        {mensajeExito && (
          <div className="ok" role="status">
            {mensajeExito}
          </div>
        )}

        <label htmlFor="login-correo">Correo</label>
        <input
          id="login-correo"
          type="email"
          autoComplete="email"
          placeholder="correo@ejemplo.com"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <label htmlFor="login-pass">Contraseña</label>
        <input
          id="login-pass"
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div className="err" role="alert">
            {error}
          </div>
        )}

        <div style={{ height: "16px" }} />
        <button className="btn" type="submit">
          Entrar
        </button>
      </form>

      <button className="link" type="button" onClick={onIrARegistro}>
        Crear una cuenta
      </button>
    </>
  );
}