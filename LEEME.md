# Registro de convivios navideños — Jefes y Subjefes de Grupo

Cuestionario en HTML que guarda todas las respuestas en Google Sheets.

**Hoja de respuestas (ya creada):**
https://docs.google.com/spreadsheets/d/1M1AoCyfvXUH6hMAoBS17Ly4wQmhCcY31HueF3s9_HIc/edit

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El formulario. Ábrelo para revisarlo; también sirve si lo subes a un hosting propio. |
| `Formulario.html` | Copia idéntica de `index.html`, lista para pegarse en Apps Script. |
| `Codigo.gs` | Backend: sirve el formulario y escribe las respuestas en la hoja. |

## Publicación (opción recomendada: todo desde Apps Script)

Con esta ruta obtienes **un solo enlace** para compartir por WhatsApp y no necesitas
contratar hosting ni configurar nada más.

1. Abre la hoja de cálculo → menú **Extensiones ▸ Apps Script**.
2. En el archivo `Código.gs` que aparece, borra todo y pega el contenido de **`Codigo.gs`**.
3. Clic en **+** (junto a "Archivos") ▸ **HTML**. Nómbralo exactamente **`Formulario`**
   (Apps Script le añade solo la extensión `.html`).
4. Borra el contenido de ese archivo nuevo y pega todo el contenido de **`Formulario.html`**.
5. Guarda (💾).
6. Ejecuta una vez la función **`prueba`** (selecciónala arriba y presiona ▶) y
   **autoriza los permisos** cuando Google te lo pida. En la pantalla
   "Google no ha verificado esta aplicación" entra en *Configuración avanzada ▸ Ir a (nombre del proyecto)*.
   Esto agrega una fila de prueba a la hoja — bórrala después.
7. Botón **Implementar ▸ Nueva implementación** ▸ engrane ▸ **Aplicación web**:
   - *Ejecutar como:* **Yo** (`lalitocoxduran@gmail.com`)
   - *Quién tiene acceso:* **Cualquier usuario**
   - **Implementar**
8. Copia la **URL de la aplicación web** (termina en `/exec`). Ese es el enlace
   que compartes con los jefes y subjefes de grupo.

> Si después editas el formulario, usa **Implementar ▸ Administrar implementaciones ▸
> ✏️ ▸ Versión: Nueva versión ▸ Implementar** para que el enlace siga siendo el mismo.

## Publicación alternativa (formulario alojado por tu cuenta)

Si prefieres subir `index.html` a GitHub Pages, Netlify o el servidor de la escuela:

1. Haz igualmente los pasos 1 a 7 de arriba (el `Formulario.html` no es necesario,
   pero no estorba).
2. Abre `index.html`, busca la línea 475:
   ```js
   var ENDPOINT = "PEGA_AQUI_LA_URL_DEL_APPS_SCRIPT";
   ```
   y reemplaza ese texto por tu URL `/exec`.
3. Sube el archivo a tu hosting.

## Columnas que se registran

`Marca de tiempo` · `Cargo` · `Grupo` · `Semestre` · `Carrera` · `Turno` ·
`Apellido paterno` · `Apellido materno` · `Nombre(s)` · `Nombre completo` ·
`Celular` · `¿Habrá convivio?` · `Motivo (si no habrá)` · `Docente responsable` ·
`Hora de inicio (aprox.)` · `Hora de término (aprox.)` ·
`Lugar (aula / taller / área)` · `¿Qué van a traer?` ·
`Enterado del encendido del árbol` · `ID de envío`

El `ID de envío` (folio) evita filas duplicadas si el navegador reintenta el envío.

## Datos tomados de los horarios

- **32 grupos** extraídos de `1ROS AGOSTO 2026.pdf`, `3EROS AGOSTO 2026.pdf` y
  `5TOS AGOSTO 2026.pdf`, con su clave, carrera y turno.
- **50 docentes** de la plantilla, más la opción *"Otro docente"*, que abre un campo
  libre donde basta con escribir el nombre o el apellido con el que lo conocen
  (no se pide el nombre completo).

## Horarios que ofrece el formulario

La lista de horas se arma sola en bloques de 30 minutos. El tope para todos los
grupos es el **encendido del árbol a las 6:00 p.m.**: solo aparecen las horas en
las que todavía caben los 90 minutos completos.

- **Matutino:** de 7:00 a.m. a 4:30 p.m. (20 opciones)
- **Vespertino:** de 11:00 a.m. a 4:30 p.m. (12 opciones)

La última opción de ambos turnos es *"4:30 p.m. → termina 6:00 p.m."*, y al elegirla
se avisa que justo a esa hora inicia el encendido. Debajo del selector se muestra en
vivo el rango completo, por ejemplo *"El convivio iría de las 3:00 p.m. a las
4:30 p.m. (1 h 30 min)"*.

Para ajustarlo, edita en el `<script>` de `index.html`: `DURACION` (90 minutos),
`TOPE` (18:00) e `INICIO` (primera hora de cada turno).

## Lugar del convivio

Lista de **Aula 1 a Aula 20** más la opción *"Otro: taller, área u otro espacio"*,
que abre un campo libre para escribir el nombre del taller, aula o área.
Como ayuda, debajo de la pregunta se muestra el aula que el horario asigna al grupo
elegido (*"Según el horario, tu grupo está en Aula 9"*), pero no se preselecciona:
siempre eligen ellos.

Para cambiar grupos o docentes, edita los arreglos `GRUPOS` y `DOCENTES` dentro del
bloque `<script>` de `index.html` (y vuelve a copiarlo a `Formulario.html`).
