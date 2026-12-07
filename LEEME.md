# Registro de convivios navideños — Jefes y Subjefes de Grupo

Cuestionario en HTML que guarda todas las respuestas en Google Sheets.
**Ya está publicado y funcionando.**

| | |
|---|---|
| **Enlace para los jefes de grupo** | https://cuestionariosjefes.vercel.app/ |
| **Hoja de respuestas** | https://docs.google.com/spreadsheets/d/1M1AoCyfvXUH6hMAoBS17Ly4wQmhCcY31HueF3s9_HIc/edit |
| **Repositorio** | https://github.com/luisibarra-afk/cuestionariosjefes |
| **Espejo en GitHub Pages** | https://luisibarra-afk.github.io/cuestionariosjefes/ |
| **Apps Script (`/exec`)** | Recibe los envíos. No hace falta compartirlo. |

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El formulario. Es lo que GitHub Pages publica. |
| `Codigo.gs` | Backend: recibe los envíos y escribe en la hoja. |
| `Formulario.html` | Copia idéntica de `index.html`, por si algún día quieres servir el formulario desde el propio Apps Script. |

## Cómo está armado

1. El jefe de grupo abre la página en **Vercel**.
2. Al enviar, la página hace un `POST` a la **URL `/exec` del Apps Script**
   (ya configurada en `index.html`, en la constante `ENDPOINT`).
3. El Apps Script escribe la fila en la hoja **Respuestas**.

## Cómo publicar un cambio

1. Edita `index.html`.
2. Sube el archivo al repositorio (`git push`, o *Add file ▸ Upload files* en GitHub).
3. Vercel vuelve a desplegar solo en cuanto detecta el push (GitHub Pages también).

Si editas `Codigo.gs`, pégalo en el editor de Apps Script y luego usa
**Implementar ▸ Administrar implementaciones ▸ ✏️ ▸ Versión: Nueva versión ▸ Implementar**,
para que la URL `/exec` siga siendo la misma.

> **Nota:** si alguien abre la URL `/exec` directamente en el navegador, verá un error
> porque el proyecto de Apps Script no tiene el archivo HTML `Formulario`. Para que en
> su lugar muestre un enlace al cuestionario, pega la versión actual de `Codigo.gs`
> (su `doGet` ya contempla ese caso) y vuelve a implementar.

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
