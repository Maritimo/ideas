# IDEAS

Web estática compatible con GitHub Pages. Las tarjetas se cargan dinámicamente desde `data/cards.json`.

## Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Sube el contenido de la carpeta `IDEAS` a tu repositorio.
3. En GitHub, entra en **Settings → Pages** y selecciona la rama y carpeta donde están los archivos.
4. Abre la URL publicada.

## Añadir tarjetas
Edita `data/cards.json` y añade objetos con esta estructura:

```json
{
  "id": 3,
  "titulo": "Título de la tarjeta",
  "descripcion": "Descripción breve",
  "url": "pagina.html",
  "categoria": "Categoría"
}
```

Las dos primeras tarjetas también están en el JSON; no están fijadas en el HTML.

## Nota
Al probarlo en local, usa un servidor web local. Abrir `index.html` directamente como `file://` puede impedir que el navegador lea el JSON mediante `fetch`.
