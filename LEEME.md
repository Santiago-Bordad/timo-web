# Web de Timo

Sitio estático de TimoClips: "El negocio de la vivienda, explicado por Timo".
Todo está en un solo archivo, `index.html` (HTML, CSS y JS, sin servidor ni APIs pagas).
`pruebas.js` verifica las cuentas de las calculadoras.

## Qué tiene

- Sección "Los videos de Timo" (#videos) con las miniaturas de los últimos videos, del más nuevo al más viejo.
- Inicio con botones "Ver el canal en YouTube" y "Suscribite".
- Calculadora de hipoteca: sistema francés (cuota, total pagado, intereses, tabla por año o mes, gráfico capital vs. interés) y modo en UI/UVA.
- Calculadora "¿Alquilar o comprar?" con supuestos editables.
- 4 guías con fuentes, 11 noticias (23/11 al 07/12/2026) y 9 datos de vivienda con fuente.
- Aviso legal: contenido educativo, no asesoramiento financiero.

## Dónde está publicada

- Web pública (GitHub Pages): https://santiago-bordad.github.io/timo-web/
- Repo público solo con la web: `Santiago-Bordad/timo-web` (no tiene prompts ni nada del sistema).
- Copia de trabajo en el repo privado: `TimoClips/Web/`.
- Las poses de Timo están en `img/` (sacadas de `Kits\Biblioteca\Poses\PNG\`, pasadas a .webp livianas).

Para actualizar la web: cambiar los archivos en `timo-web` (desde github.com: abrir el archivo, lápiz, editar y "Commit changes"). GitHub Pages se actualiza solo en 1-2 minutos. Después poné el link en la descripción del canal y de los videos.

## Cómo actualizar las noticias

1. Abrí `index.html` con un editor de texto (Bloc de notas o VS Code).
2. Buscá `const NOTICIAS = [`. Cada noticia es un bloque así:

```js
 {fecha:"2026-12-07",pais:"Argentina",titulo:"Título corto",
  texto:"Resumen de 2 o 3 líneas escrito con palabras propias (no copiar la nota).",
  fuente:"Nombre del medio",url:"https://link-a-la-nota"},
```

3. Agregá las nuevas arriba, borrá las viejas (dejá entre 8 y 12) y cuidá las comas entre bloques.
4. La fecha va como `AAAA-MM-DD`; la página las ordena sola de la más nueva a la más vieja.
5. Cambiá también el texto de las fechas en la sección (buscá `Resúmenes propios de noticias publicadas entre`).
6. Los datos están en `const DATOS = [` con el mismo formato (título, número grande, barras, fuente y link).
7. Guardá y subilo a `timo-web` (GitHub Pages se actualiza solo).

O más fácil: pedíselo a Claude en un chat ("actualizá las noticias de la web de Timo").

## Cómo sumar un video nuevo

1. Miniatura: `thumbnail.jpg` del video pasada a .webp de 201x360 (short) o 640x357 (largo), en `img/videos/[tema].webp`.
2. En `index.html`, dentro de `<div class="vids">`, copiá una tarjeta `<a class="vid" ...>` y ponela primera.
3. El link va al video (`https://youtu.be/...`) si ya es público; si no, al canal (`.../shorts`).
4. Pasá la etiqueta "Nuevo" (`tag new`) a la tarjeta nueva y sacásela a la anterior. Dejá entre 5 y 8 tarjetas.
5. Los videos largos llevan `class="vid wide"`.

## Probar las cuentas

Con Node instalado: `node Web/pruebas.js` (tiene que decir `18 OK, 0 FALLAS`).
Casos: 100.000 al 5% a 20 años = cuota 659,96; 200.000 al 3% a 30 años = 843,21; cuota de 800 a 30 años al 3% y al 4% = préstamo de ~190.000 y ~168.000 (coincide con el ejemplo de Fotocasa en El Español, 05/12/2026).
