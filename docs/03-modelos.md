# Modelos en marcha

> Histórico. El sitio actual está en `04-propuestas.md` (portada y aparatos) y `05-personaje.md`.

Continuación de `02-diseno-v2.md`. El v2 dejó cada proyecto con una portada dibujada en tres piezas. Aquí esas portadas dejan de ser imágenes y pasan a ser modelos que funcionan. Lo demás del v2 (tipografía, retícula, color, personaje, telón, dos idiomas) se queda igual.

## Reglas

1. **Un modelo explica, no adorna.** Lo que se mueve es el mecanismo del proyecto: la tarea que se termina, el precio que cambia de escala, el marcaje que la base se niega a borrar.
2. **Es DOM y CSS.** Sin WebGL ni librerías nuevas: se ve igual en cualquier equipo, no pesa y el texto queda nítido.
3. **Con movimiento reducido sigue completo.** Las piezas no se mueven, el despiece aparece ya separado y la navegación es directa.

## Portada (`covers/plate.module.css`, `ModelDriver.tsx`)

- Cada pieza tiene una profundidad fija (`--z`: 1, 2.6 y 4.2).
- `ModelDriver` pone `data-live` en la portada que tiene al menos 60 % en pantalla. Ahí se levantan las piezas y corre su mecanismo; funciona también en el teléfono, donde no hay cursor.
- Con ratón, la portada se inclina hasta 7° siguiendo el puntero (`--tx`, `--ty`).

## Viaje (`Curtain.tsx`, `globals.css`)

- La portada que se presiona crece hasta ocupar su lugar en la ficha, con una transición de vista nativa (`document.startViewTransition`) y el nombre `cover`.
- El telón sigue en el resto de la navegación y cubre los navegadores que no tienen la transición.
- Si la ruta tarda más de 1.5 s, la página cambia sin esperar.

## Despiece (`CaseModel.tsx`, `caseModel.module.css`)

- En cada ficha, la misma portada vista desde arriba con sus tres piezas separadas y una leyenda numerada (`pieces` en `projects.ts`, en el orden del dibujo).
- `--k` va de 0 a 1 con el scroll donde el navegador tiene `animation-timeline: view()`; en los demás aparece separado.
- Señalar una línea de la leyenda deja sola su pieza.

## Siguiente proyecto (`CaseNav.tsx`)

- El siguiente proyecto se ve, no solo se nombra: su portada es el enlace y viaja a su ficha.

## Agregar un proyecto

1. Entrada en `src/content/projects.ts`, con sus tres `pieces`.
2. Portada en `src/components/work/covers/`: una raíz con tres `.frag` hijos directos, medidas en `em` y datos inventados.
3. Registro en `covers/index.ts`.
