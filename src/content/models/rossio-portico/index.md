---
name: Pórtico de indicadores de andén de Lisboa-Rossio
summary: >-
  Dos indicadores de andén de Velec colgados lado a lado de un pórtico sobre
  un par de andenes de Rossio, con un reloj de Bodet centrado debajo.
kind: installation
operators:
  - ref: refer
    role: owner
    to: 2015
  - ref: infraestruturas-de-portugal
    role: owner
    from: 2015
status: in-service
locations:
  - site: pt/lisboa-rossio
    status: in-service
    note: >-
      Sobre el final de los andenes 1 y 2, del 3 y el 4 y del 4 y el 5.
installation:
  size: { width: 463.4, height: 126 }
  structure:
    # The portal: a beam over both signs, its corners cut, its sides coming
    # down clear of the signs and turning in over the two posts.
    - width: 9
      points: [[74, 106.5], [17.9, 106.5], [4.5, 93.1], [4.5, 17.9], [17.9, 4.5], [445.5, 4.5], [458.9, 17.9], [458.9, 93.1], [445.5, 106.5], [389.4, 106.5]]
    # The posts stand under the ends of the portal.
    - width: 24
      points: [[62, 111], [62, 126]]
    - width: 24
      points: [[401.4, 111], [401.4, 126]]
    # The bar between the signs that holds the clock.
    - width: 9
      points: [[231.7, 9], [231.7, 97.4]]
    # Two hangers for each sign.
    - width: 6
      points: [[66, 9], [66, 20]]
    - width: 6
      points: [[179.3, 9], [179.3, 20]]
    - width: 6
      points: [[284.1, 9], [284.1, 20]]
    - width: 6
      points: [[397.4, 9], [397.4, 20]]
  elements:
    - id: izquierda
      model: velec-anden
      variant: velec
      params: { anden: '4' }
      platforms: ['4']
      at: { x: 20, y: 20, width: 205.3 }
    - id: derecha
      model: velec-anden
      variant: velec
      params: { anden: '3' }
      platforms: ['3']
      at: { x: 238.1, y: 20, width: 205.3 }
    - id: reloj
      model: bodet-reloj-lisboa
      at: { x: 174.4, y: 97.4, width: 114.6 }
photos:
  - id: rossio-noche
    src: ./rossio-noche.jpg
    alt: >-
      Dos indicadores encendidos colgados de un pórtico sobre los andenes de
      Rossio, de noche, con un reloj digital centrado debajo y trenes a los
      lados.
    caption: Lisboa-Rossio, andenes 4 y 3, de noche.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-portico-otra-cara
    src: ./rossio-portico-otra-cara.jpg
    alt: >-
      De frente, la caja de un indicador con su ventana de puntos y su
      pantalla, y el borde de la del indicador vecino, colgadas de un
      pórtico metálico.
    caption: Lisboa-Rossio. La otra cara, con el andén 3 a la izquierda.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-de-lejos
    src: ./rossio-de-lejos.jpg
    alt: >-
      Un pórtico metálico con dos indicadores y un reloj debajo, al final de
      un andén de Rossio, con la gran cristalera de la estación al fondo.
    caption: Lisboa-Rossio, desde el andén.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-andenes-solis
    src: ./rossio-andenes-solis.jpg
    alt: >-
      Los andenes de Rossio bajo la cubierta de hierro y cristal, con varios
      pórticos de indicadores, uno de ellos en primer plano con su reloj
      debajo, y trenes al fondo.
    caption: Lisboa-Rossio, a lo largo de los andenes.
    date: '2026-09'
    place: Lisboa-Rossio
    author: Mario Solís
    license: rights-reserved-credited
  - id: rossio-portico-solis
    src: ./rossio-portico-solis.jpg
    alt: >-
      De cerca y desde abajo, un indicador colgado de un pórtico, con el
      borde del indicador vecino y, debajo, el reloj con un aviso pegado.
    caption: Lisboa-Rossio. Un pórtico de cerca, con el reloj fuera de servicio.
    date: '2026-09'
    place: Lisboa-Rossio
    author: Mario Solís
    license: rights-reserved-credited
  - id: via-libre-1998
    src: ./via-libre-1998.jpg
    alt: >-
      Un pórtico con dos indicadores sobre los andenes de Rossio y, debajo, un
      reloj digital, con un tren al fondo.
    caption: Lisboa-Rossio, andenes 3 y 4. Publicada en 1998, con un reloj digital en lugar del de agujas.
    date: '1998-07'
    place: Lisboa-Rossio
    author: Vía Libre
    source: Revista Vía Libre, julio de 1998
    license: rights-reserved-credited
stage: stub
---

Dos [indicadores de andén de Velec](../velec-anden/), uno para cada andén
de un par, colgados lado a lado de un pórtico sobre el final de los andenes
de Lisboa-Rossio, con un [reloj de Bodet](../bodet-reloj-lisboa/) centrado
debajo. Hay uno así sobre los andenes 1 y 2, otro sobre el 3 y el 4 y otro
sobre el 4 y el 5.

## Cómo es

Los dos indicadores son de doble cara, y desde cada lado se ve la ventana a
la izquierda: el orden de los andenes se invierte según desde dónde se
mire. El dibujo muestra el de los andenes 3 y 4 por la cara de la
fotografía nocturna, con el 4 a la izquierda.

El pórtico es de tubo de acero cuadrado: una viga sobre los dos
indicadores, con las esquinas cortadas en diagonal, baja por los lados,
algo separada de ellos, y vuelve hacia dentro sobre dos postes. Cada indicador cuelga de la viga por
dos piezas cortas. El reloj cuelga de una barra que baja de la viga entre
los dos indicadores. En diciembre de 2026, el del pórtico de los andenes 3
y 4 llevaba pegado un aviso de «Temporariamente fora de serviço», que el
dibujo no muestra; en septiembre, el del pórtico de los andenes 4 y 5
llevaba otro igual.

Las medidas del dibujo son proporciones tomadas de las fotografías,
expresadas en las unidades del dibujo; no son tamaños medidos.

## Dónde y cuándo

Ya estaban en 1998: una fotografía de *Vía Libre* de julio de ese año
muestra el pórtico de los andenes 3 y 4 con un reloj digital debajo, en lugar
del de agujas.

## Lo que no se sabe

- **Cuándo se colgaron.**
- **Cuándo se cambió el reloj.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
