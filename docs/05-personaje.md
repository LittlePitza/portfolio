# El personaje

Luis, dibujado a tinta: cabello negro hacia arriba, barba de puntos, lentes, audífonos, sobrecamisa
naranja y tenis altos. El logo firma y el personaje habla: no van juntos como dos caras grandes.

## Cómo está hecho

Un esqueleto en 3D lleva el peso, los brazos y las piernas; encima, cada cuadro se calca como tinta
plana. En pantalla nunca hay 3D. El cabello, la sobrecamisa, las agujetas, los lentes, los audífonos y
el llavero tienen cada uno su propio resorte. Las manos son formas simples: son parte del dibujo, no
lo principal.

| Clip | Dónde | Qué hace |
| --- | --- | --- |
| `lean` | portada, 404 | espera con las palmas en la letra |
| `shove` | portada, 404 | se inclina, empuja y vuelve; suelta a los 0.40 s |
| `walk` | cambio de página | camina empujando el título |
| `shake`, `shakeBust` | todas | solo se mueven el cabello y la ropa |
| `bust`, `wave` | Sobre mí, Contacto, portada | sigue la música y saluda |

## Reglas

- Los pies no resbalan y las palmas no se separan de lo que empujan mientras lo empujan.
- Las palmas necesitan un borde recto: por eso la primera letra va dentro de un bloque.
- Con movimiento reducido queda el dibujo fijo y los nombres cambian de golpe.
- Las hojas viven en `src/assets/luis`, en dos tamaños, y `clips.json` guarda cuadros, duración, manos
  y ojos.
