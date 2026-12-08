// ÚNICO lugar donde se guardan y leen datos de usuarios.
// Hoy usa el navegador. Al conectar la base de datos solo se cambia este archivo.
const Almacen = {
  async leer(clave) {
    try { return JSON.parse(localStorage.getItem(clave)) || []; } catch (e) { return []; }
  },
  async guardar(clave, datos) {
    try { localStorage.setItem(clave, JSON.stringify(datos)); } catch (e) {}
  }
};
