# Estructura del proyecto

## Páginas (lo que se ve)
```
index.html            Portada
aprender/             index.html
  cursos/             index.html, fisica/, calculo/
  clases/             index.html
  biblioteca/         index.html
proyectos/            index.html, ver.html
componentes/          index.html
herramientas/         index.html, que-armar, calculadoras, ruta, fallas, reto
comunidad/            index.html
vip/                  index.html
cuenta/               index.html (inicio de sesión)
```

## Recursos
```
assets/css/estilos.css   Diseño de toda la web
assets/js/comun/         Menú y pie (en todas las páginas)
assets/js/datos/         Contenido: noticias, cursos, clases, biblioteca, proyectos, componentes
assets/js/paginas/       Funcionamiento de cada página
assets/js/servicios/     almacen.js (datos) y sesion.js (inicio de sesión)
assets/img/componentes/  Imágenes de piezas
assets/img/proyectos/    Fotos de proyectos
assets/pdf/              PDF
```

## Reglas
1. Contenido nuevo: solo en `datos/`.
2. Una función nueva: un archivo en `paginas/` con el nombre de su página.
3. Solo `servicios/` habla con el navegador o la base de datos.
4. Nombres en minúsculas, sin espacios ni tildes.
5. Un cambio a la vez, probarlo y hacer commit.
6. No subir contraseñas, claves secretas ni contenido de pago.

## Imágenes y videos
- Imagen: guárdala en `assets/img/...` y escribe su nombre en el archivo de datos.
- Video: súbelo a YouTube y pon su código en `youtube:` (en `datos/clases.js` o en un proyecto).
  No guardes videos en el repositorio: GitHub rechaza archivos de más de 100 MB.

## Menú
Se cambia en `assets/js/comun/menu.js`. La portada y `aprender/index.html` tienen sus tarjetas en su propio HTML.
