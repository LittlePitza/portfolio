# 04 · Portada y aparatos en 3D

Punto de partida: en la portada los proyectos no se veían. La cubierta ocupaba cerca de una cuarta parte de una pantalla ancha, los nombres vecinos salían difuminados y había once proyectos de peso muy distinto.

## Selección: seis proyectos

| Se queda | Por qué |
| --- | --- |
| to-work | Producto propio en uso, con servidor MCP |
| to-planner | Dos apps sobre una sola base |
| B2B Marketplace | Comercio con pagos y precios en servidor |
| MeetScribe | IA local, código abierto |
| TI Hub | Operación real con SLA |
| Attendance | Reglas de negocio en la base de datos |

Salen Maintenance (repite lo que muestra TI Hub), PIMSA Web (sitio corporativo), Password Vault (estudio individual), Woodland Setup y D&D Companion (pasatiempo). Sus rutas llevan al índice y su texto y dibujos siguen en el historial de git. Si uno regresa, conviene que sea Woodland: es el único con demo pública.

## Portada: el Selector

Se compararon tres propuestas navegables: un proyecto por pantalla, un mosaico de seis y un selector. Se eligió el **Selector** el 30 de diciembre de 2026; las otras dos están en el historial de git (`b73703d`).

- Los seis nombres siempre a la vista y un solo escenario. Señalar uno, o llegar a él con el teclado (Tab, flechas, Inicio y Fin), trae su aparato y tiñe la pantalla. Presionarlo abre el proyecto.
- En el celular los aparatos se deslizan. El primer toque en un nombre lo elige y el segundo lo abre; el botón «Ver proyecto» abre el elegido.
- Sin JavaScript es una lista de enlaces, cada uno con su descripción, que ya viene en el HTML del servidor.

Todo el sitio comparte ese estilo: Archivo con ancho variable para nombres y títulos, planos grandes y redondeados con el color de cada proyecto, y una barra flotante con el menú completo a la vista en cualquier ancho. El azul cielo es de Luis: su retrato, Contacto y el paso entre páginas. No hay animación de entrada que tape el sitio al abrirlo.

## Aparatos

Cada proyecto es un aparato cuyas piezas dicen lo que hace: la consola de tareas, el escritorio con la tarjeta, la báscula, la grabadora, el teléfono de soporte y el reloj checador. Todos los datos que se leen en ellos son inventados.

Se modelan con código en Blender (`scripts/models`, un archivo por aparato sobre `kit.py`) y se guardan como WebP con transparencia en `public/models/<slug>`:

- `still-1600` y `still-800`: la imagen fija. Es lo único que carga sin JavaScript, con movimiento reducido o con ahorro de datos.
- `turn` y `turn-s`: 13 cuadros del giro, de -23° a -5°. Siguen al puntero, o al desplazamiento en el celular, y solo se piden cuando el aparato está en pantalla.
- `apart`: 11 cuadros en los que se separan las piezas, en la página de cada proyecto. `places.json` guarda dónde queda cada pieza para poner su número.

Sin WebGL: el detalle es el de un render, no pesa en la batería y se ve igual en todos los equipos.

Para volver a generarlos: Python con `bpy`, `pillow` y `numpy`, las fuentes Inter y DejaVu instaladas, y `scripts/models/render.sh`. Tarda cerca de una hora en cuatro núcleos.
