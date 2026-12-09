---
name: Cartel de dos vías de Ikusi, Atocha Cercanías
summary: >-
  Dos teleindicadores de cristal líquido de Ikusi en lo alto de un poste, uno
  para cada vía, que hubo en los andenes de Atocha Cercanías.
kind: installation
operators:
  - ref: renfe-cercanias-madrid
    role: operator
status: retired
locations:
  - site: es/madrid-atocha-cercanias
    status: retired
    note: Sobre los andenes, uno por andén, entre las dos vías.
installation:
  size: { width: 261.5, height: 92.8 }
  elements:
    - id: izquierda
      model: ikusi-anden-atocha
      variant: izquierda
      platforms: ['3']
      at: { x: 0, y: 0, width: 120.4 }
    # Between the two signs, over the pole.
    - id: junta
      at: { x: 120.4, y: 0.3, width: 20.7, height: 52.14 }
      panel:
        fill: '#1e2122'
        edge: '#3b4042'
        lines: []
    - id: derecha
      model: ikusi-anden-atocha
      variant: derecha
      platforms: ['4']
      at: { x: 141.1, y: 0, width: 120.4 }
    - id: poste
      at: { x: 125.75, y: 52.74, width: 10, height: 40 }
      panel:
        fill: '#8f9497'
        lines: []
photos:
  - id: archivo-renfe-vias-7-8
    src: ./archivo-renfe-vias-7-8.jpg
    alt: >-
      Un cartel de dos mitades sobre un poste, con el texto en amarillo y una
      línea roja bajo cada una, al fondo de un andén visto desde arriba.
    caption: Atocha Cercanías, vías 8 y 7.
    place: Atocha Cercanías
    author: Archivo Renfe
    source: Facebook, compartida por Bvemike
    license: rights-reserved-credited
  - id: archivo-renfe-vias-1-2
    src: ./archivo-renfe-vias-1-2.jpg
    alt: >-
      Un cartel de dos mitades sobre un poste, al fondo de un andén lleno de
      viajeros visto desde arriba.
    caption: Atocha Cercanías, vías 2 y 1. En la vía 1, un aviso en lugar del destino.
    place: Atocha Cercanías
    author: Archivo Renfe
    source: Facebook, compartida por Bvemike
    license: rights-reserved-credited
  - id: via-libre-1995
    src: ./via-libre-1995.jpg
    alt: >-
      Un cartel alargado en lo alto de un poste, bajo los lucernarios de la
      estación, con el texto en amarillo verdoso y una línea roja bajo cada
      mitad.
    caption: Atocha Cercanías, vías 4 y 3. Publicada en 1995.
    date: '1995-01'
    place: Atocha Cercanías
    author: Vía Libre
    source: Revista Vía Libre, enero de 1995
    license: rights-reserved-credited
  - id: atocha-vias-3-4
    src: ./atocha-vias-3-4.jpg
    alt: >-
      Un cartel de dos mitades visto desde arriba, sobre un tren de Cercanías
      parado en el andén.
    caption: Atocha Cercanías, vías 3 y 4.
    place: Atocha Cercanías
    author: Archivo Renfe
    source: Facebook, compartida por Bvemike
    license: rights-reserved-credited
  - id: trenes-hoy-1989
    src: ./trenes-hoy-1989.jpg
    alt: >-
      Un cartel de dos mitades en medio de un andén abarrotado, con la
      estación vista desde lo alto y un tren a la izquierda.
    caption: Atocha Cercanías, vías 2 y 1, 1989. La fotografía más antigua que se conoce de los carteles.
    date: '1989'
    place: Atocha Cercanías
    author: Trenes Hoy
    source: Revista Trenes Hoy, n.º 26, 1989
    license: rights-reserved-credited
  - id: via-libre-1990
    src: ./via-libre-1990.jpg
    alt: >-
      Un cartel de dos mitades sobre un poste, en medio de un andén abarrotado
      visto desde arriba.
    caption: Atocha Cercanías, vías 3 y 4. Publicada en 1990.
    date: '1990-02'
    place: Atocha Cercanías
    author: Luna
    source: Revista Vía Libre, febrero de 1990
    license: rights-reserved-credited
  - id: trenes-hoy-1991
    src: ./trenes-hoy-1991.jpg
    alt: >-
      Un cartel de dos mitades en lo alto de un poste, rodeado de viajeros que
      esperan en el andén.
    caption: Atocha Cercanías, vías 3 y 4. Publicada en 1991.
    date: '1991'
    place: Atocha Cercanías
    author: Trenes Hoy
    source: Revista Trenes Hoy, n.º 42, 1991
    license: rights-reserved-credited
  - id: via-libre-1996
    src: ./via-libre-1996.jpg
    alt: >-
      Un cartel de dos mitades colgado de la estructura, sobre un andén con
      bancos rojos y viajeros que esperan junto a un tren.
    caption: Atocha Cercanías, vías 4 y 3. Publicada en 1996.
    date: '1996-01'
    place: Atocha Cercanías
    author: Luna
    source: Revista Vía Libre, enero de 1996
    license: rights-reserved-credited
  - id: viajeros-al-tren-vias-1-2
    src: ./viajeros-al-tren-vias-1-2.jpg
    alt: >-
      Un cartel de dos mitades sobre un poste, en medio de un andén abarrotado
      visto desde arriba, con un tren parado a la derecha.
    caption: Atocha Cercanías, vías 1 y 2. Emitida en 1999.
    place: Atocha Cercanías
    author: RTVE
    sourceUrl: https://www.rtve.es/play/videos/viajeros-al-tren/tren-todos-dias-06-07-1999-caminero/
    source: RTVE Play, «Viajeros al tren», «El tren de todos los días»
    license: rights-reserved-credited
  - id: via-libre-1989-vias-3-4
    src: ./via-libre-1989-vias-3-4.jpg
    alt: >-
      Un cartel de dos mitades sobre un poste, junto a un tren de coches
      azules parado en el andén.
    caption: Atocha Cercanías, vías 3 y 4, en un anuncio de Ikusi. Publicada en 1989.
    date: '1989-12'
    place: Atocha Cercanías
    author: Ikusi
    source: Revista Vía Libre, diciembre de 1989, anuncio de Ikusi
    license: rights-reserved-credited
  - id: via-libre-1990-vias-9-10
    src: ./via-libre-1990-vias-9-10.jpg
    alt: >-
      Un andén bajo una marquesina de hormigón, con un tren de Cercanías y un
      cartel de dos mitades sobre un poste.
    caption: Atocha Cercanías, vías 9 y 10. Publicada en 1990.
    date: '1990-02'
    place: Atocha Cercanías
    author: Luna
    source: Revista Vía Libre, febrero de 1990
    license: rights-reserved-credited
  - id: trenes-hoy-1991-via-8
    src: ./trenes-hoy-1991-via-8.jpg
    alt: >-
      Viajeros en un andén abarrotado bajo un cartel de dos mitades colgado de
      un poste, visto de cerca.
    caption: Atocha Cercanías, vía 8. Publicada en 1991.
    date: '1991-11'
    place: Atocha Cercanías
    author: Trenes Hoy
    source: Revista Trenes Hoy, n.º 52, noviembre de 1991
    license: rights-reserved-credited
cover: archivo-renfe-vias-7-8
stage: stub
---

En los andenes de Atocha Cercanías, cada poste llevaba en lo alto dos
[teleindicadores de andén de Ikusi](../ikusi-anden-atocha/), uno para cada
vía del andén.

## Cómo es

Los dos cuelgan uno junto al otro, como una sola caja alargada, con una
junta entre ellos, sobre el poste. Cada uno es la imagen en espejo del otro:
los rótulos impresos de las vías quedan juntos en el centro, y la hora de
cada vía, hacia el extremo de su lado.

Las medidas del dibujo son proporciones tomadas de las fotografías, no
tamaños medidos.

## Dónde y cuándo

Así aparecen en todas las fotografías que se conocen, publicadas entre 1989
y 1997, de las vías 1 a 4 y 7 a 10, y en un reportaje de RTVE emitido en
1999.

## Lo que no se sabe

- **Cuándo se instalaron y cuándo se retiraron.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
