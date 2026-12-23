# Divulgando Ciencia

Blog de divulgación científica y tecnológica de Daniel Martello, escrito en Markdown.
GitHub arma y publica el sitio solo cada vez que se agrega o cambia algo en `main`.

## Dónde está cada cosa

| Carpeta | Qué hay |
|---|---|
| `DivulgandoCiencia/posts/` | Una carpeta por entrada publicada, con su `index.md` y sus imágenes en `images/`. El nombre de la carpeta es la dirección web de la entrada. |
| `DivulgandoCiencia/categories/` | El nombre visible de cada categoría. |
| `DivulgandoCiencia/contact-us.md` | La página de contacto. |
| `borradores/` | Entradas sin publicar. Nada de acá aparece en el blog. Incluye `_PLANTILLA`, para copiar al escribir una entrada nueva. |
| `themes/hugo-theme-stack/` | El diseño (tema [Stack](https://github.com/CaiJimmy/hugo-theme-stack), versión 4.0.4). No hace falta tocarlo para escribir. |
| `layouts/`, `assets/`, `static/` | Pequeños ajustes al tema (foto de portada desde `coverImage`, fórmulas, enlaces viejos), el logo del gato y archivos sueltos. |
| `hugo.toml` | Configuración general: título, menú, cantidad de entradas por página. |

## Cómo publicar una entrada nueva

1. Copiá la carpeta `borradores/_PLANTILLA` dentro de `DivulgandoCiencia/posts/` y cambiale el nombre.
   Ese nombre va a ser la dirección: `DivulgandoCiencia/posts/mi-nueva-entrada` se publica en `.../mi-nueva-entrada/`.
   Usá minúsculas, sin acentos ni espacios (guiones en lugar de espacios), y que sea corto: no más de 50 letras.
   En Windows, las rutas muy largas no se pueden bajar a la compu. Por eso, ponele nombres cortos también a las imágenes.
2. Abrí `index.md` y completá arriba, entre las líneas `---`:
   - `title`: el título.
   - `date`: la fecha (año-mes-día). Si ponés una fecha futura, la entrada se publica sola ese día (el sitio se vuelve a armar todas las mañanas).
   - `categories`: una o más de las categorías de `DivulgandoCiencia/categories/` (ejemplo: `"cosmologia"`). Lo ideal son 2 a 4 categorías por entrada.
   - `coverImage`: el nombre de la imagen de portada, guardada en `images/`. Si no hay portada, borrá la línea.
3. Escribí el texto debajo, en Markdown. Las imágenes van en la carpeta `images` de la entrada.
   Los videos `.mp4` se ponen igual que una imagen: `![](images/mi-video.mp4)`.
4. Guardá los cambios en GitHub (commit y push, o "Add file > Upload files" desde la web).
   En uno o dos minutos la entrada aparece en el blog, en la portada, en su categoría y en el buscador.

Para dejar una entrada a medio escribir sin publicarla, guardala en `borradores/` o agregá `draft: true` arriba.
Para que una entrada aparezca siempre primera en la portada, agregá `destacado: true` arriba.

## Escribir con Obsidian

Abrí la carpeta `DivulgandoCiencia` (la que está dentro del repo) como bóveda (vault) de Obsidian. La configuración de Obsidian (carpeta `.obsidian`) no se sube a GitHub.
Para que las imágenes que pegues se guarden en la carpeta `images` de cada entrada, en Obsidian andá a
Configuración > Archivos y enlaces > "Ubicación predeterminada para nuevos adjuntos" > "En una subcarpeta de la carpeta actual",
y como nombre de subcarpeta poné `images`.

## Antes de editar en tu computadora

Primero traé los cambios de GitHub (en GitHub Desktop: "Fetch origin" y después "Pull"), así no pisás nada.
Conviene tener esta carpeta fuera de OneDrive: la sincronización de OneDrive y la de Git se pueden pisar entre sí.

## Ver el sitio en tu computadora (opcional)

Con [Hugo](https://gohugo.io/installation/) instalado, en esta carpeta ejecutá `hugo server` y abrí la dirección que muestra.
