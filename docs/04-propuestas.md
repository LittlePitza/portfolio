# 04 · Propuestas de portada y aparatos en 3D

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

## Tres propuestas en `/[locale]/propuestas`

Fuera del índice de buscadores y con un selector A / B / C arriba. Comparten datos, aparatos y páginas de proyecto; cambia la estructura.

- **A. Escaparate.** Un proyecto por pantalla. Cada panel se queda fijo y el siguiente lo cubre. Una barra con los seis nombres dice dónde vas y salta a cualquiera.
- **B. Mosaico.** Seis mosaicos en tres filas de dos. El que señalas crece a costa del vecino.
- **C. Selector.** Los seis nombres siempre a la vista y un solo escenario. Señalar uno trae su aparato y tiñe la pantalla. En el celular se desliza; el primer toque en un nombre lo elige y el segundo lo abre.

Reglas comunes: el desplazamiento es el del navegador, ningún nombre se atenúa ni se difumina, y cualquier proyecto queda a uno o dos toques.

Al elegir una, sustituye a la portada y se borran las otras dos, el selector y `variants.ts`.

## Aparatos

Cada proyecto es un aparato cuyas piezas dicen lo que hace: la consola de tareas, el escritorio con la tarjeta, la báscula, la grabadora, el teléfono de soporte y el reloj checador. Todos los datos que se leen en ellos son inventados.

Se modelan con código en Blender (`scripts/models`, un archivo por aparato sobre `kit.py`) y se guardan como WebP con transparencia en `public/models/<slug>`:

- `still-1600` y `still-800`: la imagen fija. Es lo único que carga sin JavaScript, con movimiento reducido o con ahorro de datos.
- `turn` y `turn-s`: 13 cuadros del giro, de -23° a -5°. Siguen al puntero, o al desplazamiento en el celular, y solo se piden cuando el aparato está en pantalla.
- `apart`: 11 cuadros en los que se separan las piezas, en la página de cada proyecto. `places.json` guarda dónde queda cada pieza para poner su número.

Sin WebGL: el detalle es el de un render, no pesa en la batería y se ve igual en todos los equipos.

Para volver a generarlos: Python con `bpy`, `pillow` y `numpy`, las fuentes Inter y DejaVu instaladas, y `scripts/models/render.sh`. Tarda cerca de una hora en cuatro núcleos.
