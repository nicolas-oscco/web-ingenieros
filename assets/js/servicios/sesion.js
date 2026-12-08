// INICIO DE SESIÓN (opcional para el visitante). Aún no está conectado.
// Aquí se conectará un servicio de autenticación. No guardes contraseñas tú mismo.
const Sesion = {
  async usuario() { return null; },   // null = visitante sin cuenta
  async entrar() { throw new Error("El inicio de sesión todavía no está disponible"); },
  async salir() {}
};
