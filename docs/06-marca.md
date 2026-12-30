# La marca, en dos versiones

Hay dos versiones en comparación: Iniciales y Perilla. En las vistas previas un control de la esquina
cambia una por otra; no aparece en el sitio público y se va, junto con la versión que no quede, cuando
se elija. Los seis proyectos sirven para las dos: solo cambia la aguja de sus perillas.

## Iniciales

Toda la cara es una H: las patillas son sus dos postes y el bigote su barra. La nariz es una L. Una
línea de aire separa la H del pelo y de la barba, para que la letra se lea sola. El pelo son tres
barras que no se deforman: se inclinan desde su base para apuntar, y en el cambio de página crecen una
por una. `scripts/brand/initials.py` construye los contornos y `export_initials.py` los escribe.

## Perilla

Perilla es la barba y también el botón que se gira. De ahí sale todo: una cabeza redonda, una barba
con las estrías de una perilla real y un copete que apunta. En español el nombre es un juego de
palabras; en inglés nunca se usa, y la idea se entiende igual porque se ve girar.

### El símbolo

- Una retícula de unidades con el centro de la cabeza en 0, 0. La cabeza es un círculo de 15.
- El copete sale del círculo por su tangente y vuelve a él con una curva suave. En reposo apunta a
  58.7 grados.
- La barba lleva nueve estrías de 1.2 de ancho y 2.3 de fondo, repartidas entre 20 y 160 grados.
- El bigote es una barra recta; la nariz y los ojos, un trazo y dos puntos.
- De 48 px para abajo se usa la versión chica: sin nariz, sin boca y sin estrías, con los ojos más
  grandes. Se lee desde 16 px.
- A una tinta y en negativo la cara queda del color del fondo.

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

### Qué hace en el sitio

Siempre un mismo gesto: gira y apunta.

- Portada: el copete señala el proyecto elegido. También se puede arrastrar, y un toque pasa al
  siguiente.
- Sobre mí: una perilla con siete paradas, una por cada cosa que le gusta.
- Contacto: apunta al correo.
- Cambio de página: gira de un extremo al otro mientras se encienden los puntos.
- Error 404: es el cero, y busca una parada que no existe.

No tiene brazos ni piernas. No los necesita y así no hay postura que explicar.

## Los seis proyectos

Las mismas reglas: cuerpos de tinta con esquinas redondas, ventanas de papel, un acento, puntas
redondas y una perilla cuya aguja es el copete. Donde un cuerpo pasa delante de otro queda una línea
del color de fondo. Cada uno hace un solo gesto al aparecer y se abre en tres piezas numeradas en su
página. Todos los datos que muestran son inventados.

## Cómo se genera

`scripts/brand/perilla.py` construye los contornos y `scripts/brand/export.py` escribe los del
sitio, los iconos y la imagen de la tarjeta social.
