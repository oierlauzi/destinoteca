---
name: Teleindicador Aesys de andén de Vallecas
summary: Pantalla en color con identificación de línea, destino fijo, minutos de espera y una fila inferior de paradas deslizantes.
kind: platform-indicator
technologies: [led]
transportModes: [rail]
manufacturers:
  - ref: aesys
    role: manufacturer
operators:
  - ref: renfe-cercanias-madrid
    role: operator
countries: [es]
stage: stub
locations:
  - site: es/vallecas
photos:
  - id: vallecas
    src: ./vallecas.jpg
    alt: Teleindicador de carcasa negra suspendido bajo la marquesina del andén de Vallecas.
    caption: Teleindicador de andén de Vallecas. Fecha de la fotografía no documentada.
    author: Djordje Antic
    source: Fotografía aportada por su autor
    ownWork: true
    license: cc-by-sa-4.0
references:
  - title: Adif / Renfe Cercanías - Nuevo Panel informativo en Vallecas (Renfe + C2 Chamartín)
    author: Ferrocarril Ibérico - Canal Oficial
    publication: YouTube
    url: https://www.youtube.com/watch?v=Igshp6E8I6U
    note: El fotograma conservado en la ficha del teleindicador PAGE sin fila de LED muestra la identificación C-2 sobre verde.
replica:
  id: aesys-vallecas
  params:
    source: raw
---

Teleindicador suspendido de la marquesina de Vallecas, con la marca Aesys
visible en la esquina inferior de la carcasa. La imagen muestra una matriz
luminosa en color sobre fondo oscuro y separadores rojos.

El destino permanece fijo y se corta con puntos suspensivos cuando no cabe.
La fila inferior desplaza los nombres de las paradas de derecha a izquierda,
según la observación de la Live Photo comunicada por el autor.

La identificación de línea aparece sobre rojo para C-7 en la fotografía
aportada y sobre verde para C-2 en el fotograma del vídeo citado, conservado
en la ficha del [teleindicador PAGE sin fila de LED](../page-iberica-anden-sin-led/).
Esto documenta el cambio de color entre ambas líneas. Los colores de las
restantes líneas se aproximan mediante la paleta del [plano de Cercanías Madrid](https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/Mapa_Madrid_Cercanias.pdf);
no se han comprobado en este equipo.

## Lo que no se sabe

No se conocen el modelo comercial, la resolución de la matriz, la fecha de
instalación ni la velocidad exacta del desplazamiento. Las proporciones se
han reconstruido a partir de la fotografía, sin medidas físicas del equipo.
