---
name: Indicador de andén sobre poste de Lisboa-Rossio
summary: >-
  Un indicador de andén de Velec colgado del brazo de un poste en la
  cabecera de un andén de Rossio, junto a los tornos, con un reloj de Bodet
  debajo.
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
      En la cabecera de los andenes, delante de los tornos de acceso: al
      menos en la del 4 y en la del 5.
installation:
  size: { width: 219, height: 132.3 }
  structure:
    # The post's arm: a beam over the sign, its corner cut, coming down
    # clear of it and turning in to run across the top of the post.
    - width: 8.5
      points: [[0, 4.25], [199.75, 4.25], [214.25, 18.75], [214.25, 92.1], [200.05, 106.3], [149.5, 106.3]]
    # The post, of a lighter, brushed metal, stands under the arm's end.
    - width: 45.1
      color: '#a9adac'
      points: [[172.05, 110.55], [172.05, 132.3]]
    # Two hangers for the sign.
    - width: 6
      points: [[47, 8.5], [47, 20.5]]
    - width: 6
      points: [[160.3, 8.5], [160.3, 20.5]]
    # The clock's bracket on the side of the post.
    - width: 8
      color: '#1d2020'
      points: [[140.9, 116.5], [149.5, 116.5]]
  elements:
    - id: indicador
      model: velec-anden
      variant: velec
      params: { anden: '4' }
      platforms: ['4']
      at: { x: 1, y: 20.5, width: 205.3 }
    - id: reloj
      model: bodet-reloj-lisboa
      at: { x: 22.5, y: 102.8, width: 118.4 }
photos:
  - id: rossio-poste-de-frente
    src: ./rossio-poste-de-frente.jpg
    alt: >-
      De frente, un indicador con el número 4 colgado del brazo de un poste,
      y debajo un reloj digital de cifras amarillas.
    caption: Lisboa-Rossio, andén 4.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-vestibulo
    src: ./rossio-vestibulo.jpg
    alt: >-
      Un indicador y un reloj sobre un poste curvo, ante los tornos de acceso
      y los arcos del vestíbulo de Rossio.
    caption: Lisboa-Rossio, ante los tornos.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-poste-solis
    src: ./rossio-poste-solis.jpg
    alt: >-
      Un indicador y un reloj en el poste de la cabecera de un andén de
      Rossio, junto a un tren detenido ante la topera.
    caption: Lisboa-Rossio, en la cabecera de un andén.
    date: '2026-09'
    place: Lisboa-Rossio
    author: Mario Solís
    license: rights-reserved-credited
stage: stub
---

Un [indicador de andén de Velec](../velec-anden/) colgado del brazo de un
poste en la cabecera de un andén de Lisboa-Rossio, delante de los tornos,
con un [reloj de Bodet](../bodet-reloj-lisboa/) debajo, desplazado hacia el
otro extremo. La disposición se repite en la cabecera de otros andenes,
como el 4 y el 5; el dibujo muestra la del 4.

## Cómo es

El poste es una columna cuadrada de metal pulido. Sobre ella descansa un
brazo de tubo de acero cuadrado, pintado de gris, que la cruza por encima,
sube por un lado del indicador, algo separado de él, y se dobla sobre la
caja en una viga, con las esquinas cortadas en diagonal; el indicador
cuelga de la viga por dos piezas cortas. El reloj va sujeto a un costado de
la columna por un soporte corto, por debajo de la caja del indicador y más
cerca de su otro extremo.

Las medidas del dibujo son proporciones tomadas de las fotografías,
expresadas en las unidades del dibujo; no son tamaños medidos.

## Lo que no se sabe

- **Cuándo se colgó.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
