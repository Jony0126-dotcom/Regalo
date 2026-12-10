# Regalo digital: nuestra historia de bayou

Abre `index.html` en un navegador moderno. El sitio funciona sin instalar dependencias; los audios y las fotos son archivos locales opcionales.

## Personalización rápida

Abre `script.js` y edita el objeto `CONFIG` al principio:

- `FECHA_CONOCIMOS`: fecha en formato `AAAA-MM-DD` (por ejemplo, `"2024-03-15"`). Se usa en la fecha del encuentro y en el contador.
- `FOTOS`: cambia las rutas por las fotos que pongas en `assets/`. Incluye `you`, `friend` y `memory1` a `memory6`. Si una imagen aún no existe, se verá un marco de muestra.
- `CARTA` y `TU_NOMBRE`: personalizan la nota secreta y la dedicatoria.
- `DESEOS`: edita las frases de la sección de sueños.
- `AUDIO_CUMPLEANOS` y `AUDIO_FONDO`: rutas de los audios locales.

## Archivos de medios sugeridos

Crea la carpeta `assets` junto a `index.html` y coloca ahí:

```text
assets/
  tu-foto.jpg
  foto-de-ella.jpg
  recuerdo-1.jpg ... recuerdo-6.jpg
  cancion-de-cumpleanos.mp3
  musica-de-fondo.mp3
```

La música de fondo solo comienza al pulsar el botón **Música**, por las restricciones de reproducción automática de los navegadores. El pastel puede construirse aunque todavía no hayas añadido su canción. Usa únicamente fotos y audios que tengas permiso para compartir.
