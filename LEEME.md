# Web de Timo

Sitio estático de TimoClips: "El negocio de la vivienda, explicado por Timo".
Todo está en un solo archivo, `index.html` (HTML, CSS y JS, sin servidor ni APIs pagas).
`pruebas.js` verifica las cuentas de las calculadoras.

## Qué tiene

- Sección "Los videos de Timo" (#videos) con las miniaturas de los últimos videos, del más nuevo al más viejo.
- Inicio con botones "Ver el canal en YouTube" y "Suscribite".
- Calculadora de hipoteca: sistema francés (cuota, total pagado, intereses, tabla por año o mes, gráfico capital vs. interés) y modo en UI/UVA.
- Calculadora "¿Alquilar o comprar?" con supuestos editables.
- Más calculadoras (#calculadoras): gastos de compra por país, cuánto me pueden prestar según mi sueldo y rentabilidad de alquilar una propiedad (largo plazo o por noches tipo Airbnb).
- 4 guías con fuentes, 11 noticias (23/11 al 07/12/2026) y 9 datos de vivienda con fuente.
- Sección "Aprende con Timo" (#aprende): gastos de compra por país, requisitos para alquilar por país, checklist de visita (se guarda en el celular), errores comunes, cómo leer un contrato, glosario A-Z con buscador (51 términos) y preguntas frecuentes.
- Chat "Pregúntale a Timo": botón flotante abajo a la derecha. Sin APIs ni claves: responde con una base propia de 70 preguntas (`const TIMO_QA = [` en `index.html`), sugiere preguntas, enlaza a la sección o calculadora y, si no sabe, ofrece escribir a timoclips.tv@gmail.com o ver el canal.
- Aviso legal: contenido educativo, no asesoramiento financiero.

## Plan de contenido (08/12/2026)

Ideas evaluadas para que la web tenga más información útil para el público hispano. Elegidas (las 8 mejores por utilidad, poco mantenimiento y que se puedan respaldar con fuentes):

1. Gastos de compra por país (UY, AR, ES, MX, CL, CO) con quién paga qué y fuente de cada cifra.
2. Requisitos para alquilar por país (garantías, depósito, ingresos, límites legales).
3. Calculadora de gastos de compra con valores de referencia por país y ahorro total necesario.
4. Calculadora "¿Cuánto me pueden prestar según mi sueldo?" (regla del % del ingreso, con fuentes de España y Chile).
5. Calculadora de rentabilidad de alquilar una propiedad (largo plazo o por noches).
6. Glosario inmobiliario A-Z con el país donde se usa cada palabra.
7. Checklist para visitar una vivienda + errores comunes + cómo leer un contrato.
8. Preguntas frecuentes y el chat "Pregúntale a Timo", que las enlaza con todo lo anterior.

Descartadas por ahora: comparativa de países en una sola tabla (los datos no son comparables entre sí: unos son % del precio y otros montos fijos o % del crédito) y calculadora de impuestos por país (cambian seguido y por ciudad).

## Cómo sumar preguntas al chat

1. Buscá `const TIMO_QA = [` en `index.html`.
2. Cada entrada es así:

```js
 {id:"nombre-unico",k:"palabra, otra palabra, frase de varias palabras",r:"Respuesta con palabras propias. Si tiene una cifra, que esté en la web con su fuente.",l:[["Texto del botón","#seccion"]]},
```

3. `k` son palabras clave sin tildes, separadas por coma (una palabra suelta suma 1 punto y tolera errores de tipeo; una frase suma 2). Las entradas por país llevan además `c:"pais, ciudad"` y solo responden si la pregunta nombra ese país.
4. Corré `node pruebas.js`: verifica que haya al menos 60 entradas, que los links internos existan y que las preguntas de ejemplo caigan en la respuesta correcta.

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

Con Node instalado: `node Web/pruebas.js` (tiene que decir `77 OK, 0 FALLAS`).
Casos: 100.000 al 5% a 20 años = cuota 659,96; 200.000 al 3% a 30 años = 843,21; cuota de 800 a 30 años al 3% y al 4% = préstamo de ~190.000 y ~168.000 (coincide con el ejemplo de Fotocasa en El Español, 05/12/2026).
Calculadoras nuevas: gastos de 100.000 con 2% + 3,5% + 3% = 8.500; 30% de un ingreso de 2.000 = cuota de 600 (ejemplo de Onda Vasca) y 35% de 3.000 = 1.050 (Consumer); 500 de alquiler sobre 100.000 = 6% bruto. Chat: 33 preguntas de ejemplo.

## Fuentes a revisar cada tanto

Algunas cifras de Aprende vienen de notas viejas y conviene renovarlas: gastos de compra en Chile (Diario Financiero 2021) e ingresos para arrendar en Chile (24horas 2023). El 09/12/2026 se sumaron fuentes de 2026 para Colombia (Metrocuadrado), Chile (El Mostrador), México (ISAI, Facturama) y Uruguay (garantía de la CGN, MEF). Si cambia una cifra, cambiala en la sección, en la calculadora de gastos (`const PRESETS`) y en el chat (`TIMO_QA`).
