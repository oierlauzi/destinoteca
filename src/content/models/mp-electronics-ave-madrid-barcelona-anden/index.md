---
name: Teleindicador LED de andén con reloj de MP Electronics de la alta velocidad Madrid-Barcelona
summary: >-
  El cartel de andén de Lleida Pirineus, Camp de Tarragona y Tarragona, visto
  también en Madrid-Puerta de Atocha en 2004: hora, tren y destino en tres
  filas de LED, el número de vía impreso y un reloj de agujas. Llevó primero
  una cara blanca y después la de ADIF.
kind: platform-indicator
technologies:
  - led
  - analog
transportModes:
  - rail
features:
  - integrated-clock
  - scrolling-text
  - printed-legends
manufacturers:
  - ref: mp-electronics
    role: manufacturer
operators:
  - ref: adif
    role: owner
families:
  - mp-electronics-ave-madrid-barcelona
countries:
  - es
status: in-service
variants:
  - id: cara-blanca
    name: Cara blanca
    description: >-
      Blanca, con los rótulos en azul, en una letra con remates, y el número
      de vía en azul, y el primer reloj, blanco.
    replicaPreset:
      cara: white
      esfera: original
  - id: adif
    name: Cara de ADIF
    description: >-
      Oscura, con los rótulos en castellano, catalán e inglés y el número de
      vía en blanco, y el reloj de Festina.
    replicaPreset:
      cara: adif
      esfera: festina
  - id: esfera-mp
    name: Con esfera de MP Electronics
    description: >-
      Con la cara de ADIF y un reloj con la esfera de MP Electronics, sin
      números y con su logotipo, que va también en el marco (Tarragona).
    replicaPreset:
      cara: adif
      esfera: mp
      placa: logo
  - id: reloj-derecha
    name: Reloj a la derecha
    description: Las filas a la izquierda, y a su derecha el número de vía y el reloj.
    replicaPreset:
      lado: right
  - id: reloj-izquierda
    name: Reloj a la izquierda
    description: El reloj a la izquierda, y a su derecha el número de vía y las filas.
    replicaPreset:
      lado: left
  - id: llegadas
    name: De llegadas
    description: >-
      Con la segunda fila bajo «Procedencia» en vez de «Destino» y el inglés
      como segundo idioma, como en la vía 6 de Madrid-Puerta de Atocha.
    replicaPreset:
      modo: arrivals
      cara: white
      lengua: ''
      ingles: true
      esfera: original
  - id: tercera-fila-roja
    name: Tercera fila en rojo
    description: Como se ha fotografiado en Camp de Tarragona.
    replicaPreset:
      colorfila: '#ff3b30'
locations:
  - site: es/lleida-pirineus
    status: in-service
  - site: es/camp-de-tarragona
    status: in-service
  - site: es/tarragona
    status: unknown
  - site: es/madrid-puerta-de-atocha
    status: unknown
    note: >-
      En el andén de las vías 11 y 12, fotografiado en diciembre de 2004, y
      en la vía 6.
photos:
  - id: lleida-2006
    src: ./lleida-2006.jpg
    alt: >-
      Un cartel de andén de cara blanca colgado junto a un pilar azul, con
      tres filas de LED ámbar, el número de vía en azul y un reloj de agujas a
      la derecha.
    caption: Lleida Pirineus, 2006, con la cara blanca.
    date: '2006-12-28'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P061228104.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2008
    src: ./lleida-2008.jpg
    alt: >-
      Un cartel de andén con la cara oscura de ADIF, sobre un andén al que
      llega un tren de alta velocidad.
    caption: Lleida Pirineus, 2008, ya con la cara de ADIF.
    date: '2008-01-21'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P080121011.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-via-2-2008
    src: ./lleida-via-2-2008.jpg
    alt: >-
      Carteles de andén con el reloj a la izquierda, en lo alto de un andén
      con un tren de alta velocidad parado.
    caption: Lleida Pirineus, 2008, con el reloj a la izquierda.
    date: '2008-02-23'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P080223056.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-vias-5-6-2017
    src: ./lleida-vias-5-6-2017.jpg
    alt: >-
      Dos carteles de andén colgados a los lados de un pilar, uno con el reloj
      a la izquierda y otro con el reloj a la derecha.
    caption: Lleida Pirineus, 2017, uno de cada mano.
    date: '2017-01-18'
    place: Lleida Pirineus
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/renfe/images/lleida/P170118662.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: lleida-2023
    src: ./lleida-2023.jpg
    alt: >-
      Un cartel de andén de ADIF con un reloj Festina a la izquierda, el
      número de vía y tres filas de LED ámbar, sobre viajeros en un andén.
    caption: Lleida Pirineus, 2023, con la esfera de Festina.
    date: '2023'
    place: Lleida Pirineus
    author: La Vanguardia
    sourceUrl: https://www.lavanguardia.com/uploads/2023/10/08/6522cc9577970.jpeg
    source: La Vanguardia
    license: rights-reserved-credited
  - id: camp-de-tarragona-2021
    src: ./camp-de-tarragona-2021.jpg
    alt: >-
      Un cartel de andén de ADIF colgado bajo la marquesina de una estación al
      aire libre, con el reloj a la derecha y la última fila en rojo.
    caption: Camp de Tarragona, 2021, con la tercera fila en rojo.
    date: '2021-10-01'
    place: Camp de Tarragona
    author: Bernat Borràs
    sourceUrl: https://www.trenscat.com/lav/images/camptarragona/P211001062.jpg
    source: Trenscat
    license: rights-reserved-credited
  - id: tarragona
    src: ./tarragona.jpg
    alt: >-
      Un cartel de andén de ADIF colgado de un pilar bajo una marquesina, con
      las filas a la izquierda, el número de vía y un reloj a la derecha.
    caption: Tarragona, con la esfera de MP Electronics.
    place: Tarragona
    author: Usuario de minube
    sourceUrl: https://www.minube.com/rincon/estacion-de-tren-de-tarragona-a94369
    source: minube
    license: rights-reserved-credited
  - id: atocha-2004-locomotora
    src: ./atocha-2004-locomotora.jpg
    alt: >-
      Invitados de abrigo junto a una locomotora antigua, en un andén de
      noche, con un cartel de cara blanca colgado arriba a la izquierda.
    caption: >-
      Madrid-Puerta de Atocha, vía 12, el 29 de diciembre de 2004, en la
      despedida de la vieja Renfe. Publicada en enero de 2005.
    date: '2004-12-29'
    place: Madrid Puerta de Atocha
    author: Vía Libre
    source: Revista Vía Libre, enero de 2005
    license: rights-reserved-credited
  - id: atocha-2004-ferroviarios
    src: ./atocha-2004-ferroviarios.jpg
    alt: >-
      Ferroviarios con uniformes antiguos delante de un coche histórico, con
      el mismo cartel de cara blanca colgado arriba a la izquierda.
    caption: Madrid-Puerta de Atocha, vía 12, el mismo día. Publicada en enero de 2005.
    date: '2004-12-29'
    place: Madrid Puerta de Atocha
    author: Vía Libre
    source: Revista Vía Libre, enero de 2005
    license: rights-reserved-credited
  - id: atocha-via-6
    src: ./atocha-via-6.jpg
    alt: >-
      Un cartel de andén de cara blanca, apagado, con el reloj a la derecha,
      colgado en lo alto de la nave de una estación, ante sus ventanales.
    caption: >-
      Madrid-Puerta de Atocha, vía 6, con la cara blanca y los rótulos en
      castellano e inglés.
    place: Madrid Puerta de Atocha
    author: Borja Aguado
    source: Enviada al archivo por su autor
    license: rights-reserved-credited
    permission: Su autor la envió para el archivo sin indicar licencia; se publica con su permiso.
    contributor: borja-aguado
cover: lleida-2023
references:
  - title: Lleida Pirineus
    author: Bernat Borràs
    publication: Trenscat
    url: https://www.trenscat.com/renfe/lleida_ct.html
    note: Fotografías de la estación de 2005 a 2017.
replica:
  id: mp-electronics-ave-madrid-barcelona-anden
stage: stub
---

Es el cartel de [LED](../../tecnologias/led/) con reloj de agujas que anuncia
el próximo tren de cada vía en Lleida Pirineus y en Camp de Tarragona,
estaciones de la línea de alta velocidad Madrid-Barcelona; también se ha
fotografiado en Tarragona, fuera de ella. Lo hizo
[MP Electronics](../../fabricantes/mp-electronics/), cuya placa va en el
marco, bajo las filas. Lo que comparte con el
[tablero de salidas](../mp-electronics-ave-madrid-barcelona-teleindicador/)
de Lleida se cuenta en la
[familia](../../familias/mp-electronics-ave-madrid-barcelona/).

## Cómo es

Tiene tres filas de paneles de LED, cada panel con su rótulo impreso encima.
Al lado de las filas, el número de vía, impreso en grande bajo la palabra
«Vía», y un reloj redondo de agujas. Se hace en dos manos: con el reloj en el
extremo derecho o en el izquierdo. El reloj blanco de los primeros años es
pequeño frente a la cara; los de Festina y MP Electronics, de aro metálico,
ocupan casi todo su alto.

No es el
[cartel de andén de MP Electronics para ADIF](../mp-electronics-adif-anden-reloj/):
no lleva la franja verde, el número de vía queda entre las filas y el reloj, y
la hora y el tren comparten la primera fila.

En la fotografía de 2006 tiene la cara blanca, con los rótulos y el número de
vía en azul; en las de 2008 ya lleva la oscura de ADIF, sobre la misma caja y
las mismas filas. El reloj, blanco en 2006, lleva después la esfera del
[reloj Festina de ADIF](../festina-adif-reloj/) o, en uno de Tarragona, la de
MP Electronics, sin números.

## Qué muestra

En la primera fila van dos paneles, la hora y el tren; en la segunda, el
destino; la tercera, del mismo ancho, recorre «EFECTUA PARADA EN:» y las paradas
siguientes, o da avisos. En los de llegadas, la segunda fila es la
procedencia. En Camp de Tarragona la tercera fila se ha fotografiado en rojo;
en Lleida, en ámbar.

## Dónde y cuándo

En Lleida Pirineus se ha fotografiado de 2006 a 2023, con carteles de las dos
manos, a veces en el mismo andén; en Camp de Tarragona, en 2021, bajo la
marquesina del andén. La fotografía de Tarragona no tiene fecha.

Las fotografías más antiguas que se conocen son de Madrid-Puerta de Atocha,
del 29 de diciembre de 2004: en el acto con que Renfe se despidió antes de
dividirse en Renfe y ADIF, *Vía Libre* fotografió en el andén de las vías 11
y 12 el cartel de la vía 12, con la cara blanca.

Otra fotografía de Atocha, sin fecha, muestra el de la vía 6 con la cara
blanca, pero con los rótulos en castellano e inglés, sin catalán, y
«Procedencia» en la segunda fila: anunciaba llegadas. Su segundo idioma es
el inglés, en letra más pequeña y clara; el de la segunda fila no se lee, y la
réplica pone el que ADIF usa en sus tableros («Coming from»). El reloj, el
primero, blanco, es pequeño frente a la cara.

## Lo que no se sabe

- **Cuándo se instalaron.** En diciembre de 2004 ya había uno en Atocha.
- **Cuánto tiempo estuvieron en Atocha.**
- **En qué otras estaciones de la línea los hubo.**
- **De quién era la esfera blanca del reloj de los primeros años.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
