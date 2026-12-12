---
name: Panel electromagnético de vestíbulo de PAGE Ibérica, 2 líneas
summary: >-
  Panel de vestíbulo de Renfe Cercanías Madrid con dos líneas flip-dot de 20
  caracteres, una por tren, para anunciar las próximas salidas de toda la
  estación. Visto en Tres Cantos y en Delicias.
kind: concourse-board
technologies:
  - flip-dot
  - led
transportModes:
  - rail
features:
  - scrolling-text
  - printed-legends
manufacturers:
  - ref: page-iberica
    role: integrator
operators:
  - ref: renfe-cercanias-madrid
    role: operator
families:
  - page-iberica-electromagneticos-cercanias-madrid
countries:
  - es
status: retired
variants:
  - id: tres-cantos
    name: Tres Cantos
    description: >-
      Sin «Próxima Llegada», y con un vinilo de dos puntos antes de los dos
      últimos caracteres de cada línea. Es el que muestra la réplica.
  - id: delicias
    name: Delicias
    description: >-
      La cabecera lleva también «Próxima Llegada» sobre los minutos, como el
      panel de cuatro líneas, y las líneas no tienen dos puntos.
    replicaPreset:
      dospuntos: ''
locations:
  - site: es/tres-cantos
    line: C-4
    status: retired
    note: En el vestíbulo.
  - site: es/delicias
    status: retired
    note: En el vestíbulo.
  - site: es/nuevos-ministerios
    status: retired
    note: >-
      Atribución sin confirmar, porque el reportaje de RTVE de 1999 que lo
      muestra no nombra el vestíbulo.
photos:
  - id: tres-cantos-vestibulo
    src: ./tres-cantos-vestibulo.jpg
    alt: >-
      Un panel de dos líneas colgado junto a un reloj, sobre la entrada del
      pasillo que lleva a los andenes de Tres Cantos.
    caption: Tres Cantos. Sin «Próxima Llegada» y con dos puntos en cada línea.
    place: Tres Cantos
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/cucRjHfCNvZRMeam8
    source: Google Maps
    license: rights-reserved-credited
  - id: delicias-vestibulo
    src: ./delicias-vestibulo.jpg
    alt: >-
      El panel de dos líneas de Delicias visto de cerca, desde abajo, con sus
      rótulos blancos y las líneas flip-dot iluminadas.
    caption: Delicias. Con «Próxima Llegada» en la cabecera.
    place: Delicias
    author: Gonzalo Vázquez Hidalgo
    contributor: gonzalo-vazquez-hidalgo
    license: rights-reserved-credited
  - id: nuevos-ministerios-1999
    src: ./nuevos-ministerios.jpg
    alt: >-
      Un panel negro con dos líneas encendidas, colgado junto a un reloj sobre
      los tornos de un vestíbulo de paredes rojas.
    caption: >-
      Vestíbulo sin identificar, 1999. Los planos de antes y de después son
      de Nuevos Ministerios.
    place: Nuevos Ministerios
    author: RTVE
    sourceUrl: https://www.rtve.es/play/videos/viajeros-al-tren/tren-todos-dias-06-07-1999-caminero/
    source: RTVE Play, «Viajeros al tren», «El tren de todos los días»
    license: rights-reserved-credited
references:
  - title: Viajeros al tren. El tren de todos los días
    author: RTVE
    date: '1999-07-06'
    url: https://www.rtve.es/play/videos/viajeros-al-tren/tren-todos-dias-06-07-1999-caminero/
    note: Hacia el minuto 20:00, el panel de lejos, en un vestíbulo que no nombra.
replica:
  id: page-iberica-vestibulo-2-lineas
  poster:
    via1: 1
    dest1: CHAMARTIN
    min1: 2
    via2: 2
    dest2: COLMENAR VIEJO
    min2: 13
stage: stub
---

Panel de vestíbulo de Renfe Cercanías Madrid con dos líneas
[flip-dot](../../tecnologias/flip-dot/) de 20 caracteres, que anunciaba los
próximos trenes de toda la estación. Es de la
[familia](../../familias/page-iberica-electromagneticos-cercanias-madrid/) de
los [teleindicadores de andén](../page-iberica-anden-electromagnetico/) de
[PAGE Ibérica](../../fabricantes/page-iberica/), que cuenta lo que comparte
con ellos. Se ha visto en Tres Cantos y en Delicias. Existe también una
versión de [4 líneas](../page-iberica-vestibulo-4-lineas/).

## Cómo es

La cabecera lleva «Vía», con el logotipo de Cercanías encima, y «Destino»; en
Delicias, además, «Próxima Llegada». Debajo van las dos líneas flip-dot, de 20
caracteres, cuatro más que la del cartel de andén, cada una con un «min.»
fijo al final y un tubo fluorescente debajo que la ilumina. Bajo ellas hay
una fila de [LED](../../tecnologias/led/), algo más ancha.

## Qué muestra

Cada línea anuncia un tren: la vía, el destino y los minutos que faltan. Por
la fila de LED pasa texto móvil.

## Dónde y cuándo

Los de Tres Cantos y Delicias estaban en el vestíbulo. Un reportaje de RTVE
emitido en 1999 muestra de lejos otro, sobre los tornos de un vestíbulo que
no nombra; los planos de antes y de después son de Nuevos Ministerios.

## Lo que no se sabe

- **Si las líneas son como la del cartel de andén.** De este panel no se ha
  abierto ninguna.
- **En qué otras estaciones hubo.**
- **Cuándo se instalaron y cuándo se retiraron.** No se conoce ninguno en
  servicio.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
