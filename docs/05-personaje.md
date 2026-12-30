# 05 · El personaje en 3D

Luis aparece en dos lugares y es la misma figura: el busto (Inicio y Sobre mí) y el que empuja su bloque (entre páginas, Contacto y la 404). Antes eran dos dibujos planos que no se parecían entre sí.

## Lo que lo hace él

Cabello negro peinado de lado, barba completa con puntos claros, cejas gruesas, cadena con dije, playera negra y sobrecamisa naranja con canales. Pantalón oscuro, tenis claros con una raya naranja y reloj. Es una figura de vinil, con los mismos materiales y luces que los aparatos. No se basó en ninguna foto.

## Cómo está hecho

Se modela con código: `scripts/models/sdf.py` son campos de distancia en numpy (barro que se funde y se corta) y `character.py` lo que se esculpe con ellos. Blender pone materiales, luces y cámara. `character.sh` genera todo; tarda cerca de 20 minutos en cuatro núcleos y necesita `bpy`, `numpy`, `scipy`, `scikit-image` y `pillow`.

| Archivo en `public/character` | Qué es |
| --- | --- |
| `still-920`, `still-1380`, `open-still` | El busto cerrado y abierto |
| `gaze/{altura}-{giro}` | 13 giros a tres alturas; solo la cabeza |
| `blink/{giro}` | Los ojos cerrados |
| `open/{cuadro}` | La cabeza que se abre, 12 cuadros |
| `objects/{objeto}` | Lo que lleva dentro |
| `walk`, `walk-s` | 16 pasos en una tira |

## Cómo se comporta

- **Mira** al puntero con los ojos y la cabeza, y parpadea a intervalos desiguales (`Portrait.tsx`). Al cambiar de altura parpadea, como hace una persona.
- **Se abre** al tocarlo en Sobre mí: la tapa salta sobre un resorte y salen siete objetos, cada uno con su historia (`InsideHead.tsx`).
- **Empuja** su bloque mientras llega la página siguiente (`Curtain.tsx`, `Walker.tsx`). La caminata nunca hace esperar: el telón se levanta en cuanto la página está lista.
- Trabaja solo mientras está en pantalla. En el celular no descarga los giros. Con movimiento reducido quedan las imágenes fijas, cerrada y abierta, y no hay telón. Sin JavaScript queda el busto y las historias se leen como lista.
