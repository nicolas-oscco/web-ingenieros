# Plan de NodoHub

## Quién puede hacer qué
| Acción | Visitante | Con cuenta | VIP | Administrador |
|---|---|---|---|---|
| Ver cursos, proyectos y componentes | Sí | Sí | Sí | Sí |
| Usar calculadoras y herramientas | Sí | Sí | Sí | Sí |
| Ver la comunidad | Sí | Sí | Sí | Sí |
| Publicar, comentar y calificar | No | Sí | Sí | Sí |
| Guardar avance | No | Sí | Sí | Sí |
| Ejercicios y clases VIP | No | No | Sí | Sí |
| Borrar contenido ajeno y editar noticias | No | No | No | Sí |

## Dónde va el inicio de sesión
- Pantalla: `cuenta/index.html`
- Lógica: `assets/js/servicios/sesion.js`
- Botón "Ingresar": `assets/js/comun/menu.js`

## Datos que guardará la base de datos
- perfiles: id, nombre, rol
- publicaciones: id, autor, título, texto, imagen, fecha
- comentarios: id, publicación, autor, texto, fecha
- calificaciones: publicación, usuario, estrellas (una por usuario y publicación)
- progreso: usuario, etapa
- suscripciones: usuario, estado, vence

## Etapas
1. Contenido real: noticias, PDF, videos, fotos y proyectos probados.
2. Publicar en GitHub Pages.
3. Sin servidor: ¿Qué puedo armar?, detector de fallas, enlaces de la ruta.
4. Cuentas (opcionales).
5. Comunidad real: publicar, comentar, calificar, moderar.
6. Subida de imágenes. Los videos, por enlace de YouTube.
7. Reto del mes.
8. VIP y pagos.

## Reglas de seguridad
- Usar un servicio de autenticación (propuesta: Supabase).
- Los permisos se controlan en la base de datos, no solo ocultando botones.
- Nunca subir claves secretas al repositorio.
- El contenido VIP no va en el repositorio.
- Antes de pedir datos a usuarios: política de privacidad y normas de la comunidad.

## Ideas para después
Perfil de usuario, favoritos, buscador general, notificaciones de retos.
