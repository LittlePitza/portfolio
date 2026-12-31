# La marca

Una cara que es una H: las patillas son sus dos postes, el bigote su barra y la nariz una L. El pelo son
tres barras inclinadas. Es el logo que Luis eligió, a una sola tinta.

- `src/brand/mark.ts` es la única copia de sus trazos: una versión para el menú y los iconos y otra
  para la pestaña, que se lee a 16 px.
- El logo firma: menú, icono, pestaña y CV. El personaje habla: portada, Sobre mí, Contacto, 404 y
  tarjeta social (docs/05-personaje.md). Nunca van juntos como dos caras grandes.
- La frase principal está en un solo lugar, `claim` en `src/content/site.ts`. La tarjeta social, los
  metadatos y las páginas la leen de ahí.

## Colores y letra

| Uso | Color |
| --- | --- |
| Tinta | `#141414` |
| Papel | `#f6f6f3` |
| Amarillo, el fondo de la marca | `#f5b82e` |
| Naranja, un solo acento por pieza | `#f04010` |
| Azul cielo, cuando aparece de cuerpo | `#a9cbff` |

Archivo para el nombre y los títulos, Geist para leer. Junto al símbolo, el nombre va en Archivo de
peso 760 y con el espacio entre letras cerrado.

## Los seis proyectos

Las mismas reglas: cuerpos de tinta con esquinas redondas, ventanas de papel, un acento, puntas
redondas y un control cuya aguja es una L. Donde un cuerpo pasa delante de otro queda una línea
del color de fondo. Cada uno hace un solo gesto al aparecer y se abre en tres piezas numeradas en su
página. Todos los datos que muestran son inventados.

## Cómo se genera

`scripts/brand/export.py` escribe `icon.svg`, `apple-icon.png` y `favicon.ico` a partir de `mark.ts`.
