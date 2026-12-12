---
name: Teleindicador electromagnético de andén de PAGE Ibérica
summary: >-
  Cartel de andén de Renfe Cercanías Madrid, instalado desde 1994: una línea
  flip-dot de 16 caracteres para el destino y los minutos, y debajo una fila
  de LED para las paradas.
kind: platform-indicator
technologies:
  - flip-dot
  - led
transportModes:
  - rail
features:
  - scrolling-text
  - night-lighting
  - printed-legends
manufacturers:
  - ref: page-iberica
    role: integrator
  - ref: telenorma
    role: electronics
operators:
  - ref: renfe-cercanias-madrid
    role: operator
families:
  - page-iberica-electromagneticos-cercanias-madrid
countries:
  - es
status: retiring
locations:
  - site: es/embajadores
    line: C-5
    status: retired
    note: Colgado del techo del andén subterráneo. Fotografiado en 1994.
  - site: es/mostoles
    status: retired
    note: Fotografiado aún en montaje en mayo de 1994, y en servicio en 1997.
  - site: es/villalba
    status: retired
    note: Fotografiado en servicio en 1997, montado sobre poste.
  - site: es/pitis
    to: 2026
    status: retired
    note: Fotografiado en servicio en 2026.
  - site: es/aravaca
    to: 2026
    status: retired
    note: Una unidad desmontada sobre el andén en junio de 2026.
  - site: es/tres-cantos
    line: C-4
    status: retired
    note: Sobre postes, uno por vía, con un reloj entre ambos.
  - site: es/cantoblanco
    line: C-4
    status: retired
  - site: es/el-goloso
    line: C-4
    status: retired
    note: Sobre postes, uno por vía, con un reloj entre ambos.
  - site: es/delicias
    status: retired
    note: Uno por andén, colgados de la marquesina. Fotografiados en servicio en 2016.
  - site: es/cercedilla
    status: retired
  - site: es/los-molinos
    status: retired
  - site: es/collado-mediano
    status: retired
  - site: es/galapagar
    status: retired
    note: Sobre poste.
  - site: es/mendez-alvaro
    line: C-5
    status: in-service
    note: En servicio a noviembre de 2026.
variants:
  - id: marquesina
    name: Colgado de la marquesina
    description: Suspendido sobre el andén, bajo la marquesina.
  - id: poste
    name: Sobre poste
    description: >-
      Montado en un poste. En El Goloso y Tres Cantos, por parejas, uno por
      vía, con un reloj de estación entre ambos.
  - id: sin-numero-de-via
    name: Sin número de vía
    description: >-
      El número de vía es un vinilo aparte. En algunas fotografías el cartel
      no lo lleva y dice solo «Vía».
    replicaPreset:
      via: ''
  - id: proximo-tren
    name: Con «Próximo tren»
    description: >-
      Algunos carteles, como el de Cercedilla, llevan en la cabecera «Próximo
      tren» en lugar de «Próxima Llegada».
    replicaPreset:
      rotulo: tren
photos:
  - id: embajadores-1994
    src: ./embajadores-1994.jpg
    alt: >-
      Un cartel colgado del techo del andén subterráneo de Embajadores, con
      dos hombres posando debajo.
    caption: Embajadores, 1994.
    date: '1994'
    place: Embajadores
    author: Luna
    sourceUrl: https://archivo.docutren.com/uploads/r/fototeca-2/b/4/d/b4d9092e28e7aad9d450c75629425407861f58b38ce70a3a875cbf7a292ef060/FD_05782_141.jpg
    source: Fototeca de la Fundación de los Ferrocarriles Españoles, FD_05782
    license: rights-reserved-credited
  - id: via-libre-1997
    src: ./via-libre-1997.jpg
    alt: >-
      Un cartel de andén visto de cerca, con sus rótulos blancos, el logotipo
      de Cercanías y la línea flip-dot encendida.
    caption: Estación sin identificar, 1997.
    date: '1997'
    author: Vía Libre
    source: Revista Vía Libre, 1997
    license: rights-reserved-credited
  - id: mostoles-1997
    src: ./mostoles-1997.jpg
    alt: >-
      Un cartel sobre el andén de Móstoles, lleno de viajeros, junto a un tren
      de Cercanías.
    caption: Móstoles, 1997.
    date: '1997'
    place: Móstoles
    author: Publicación en Facebook
    sourceUrl: https://www.facebook.com/groups/574304876033372/permalink/4106013116195846/
    license: rights-reserved-credited
  - id: villalba-1997
    src: ./villalba-1997.jpg
    alt: >-
      Un cartel montado sobre un poste en el andén de Villalba.
    caption: Villalba, 1997. Sobre poste.
    date: '1997'
    place: Villalba
    author: Publicación en Facebook
    sourceUrl: https://www.facebook.com/groups/574304876033372/permalink/4097551237042034/
    license: rights-reserved-credited
  - id: anuncio-via-libre-1997
    src: ./anuncio-via-libre-1997.jpg
    alt: >-
      Un anuncio de PAGE Ibérica, S.A., con su logotipo, una lista de
      actividades y la fotografía de un cartel de andén.
    caption: Anuncio de PAGE Ibérica en *Vía Libre*, marzo de 1997.
    date: '1997-03'
    author: PAGE Ibérica, S.A.
    source: Revista Vía Libre, marzo de 1997
    license: rights-reserved-credited
  - id: viajeros-al-tren-1999
    src: ./viajeros-al-tren.jpg
    alt: >-
      Un cartel de andén colgado bajo una marquesina, con la línea flip-dot y
      la fila de LED encendidas, junto a un reloj redondo.
    caption: >-
      Estación sin identificar, 1999. Con la fila de LED en marcha.
    author: RTVE
    sourceUrl: https://www.rtve.es/play/videos/viajeros-al-tren/tren-todos-dias-06-07-1999-caminero/
    source: RTVE Play, «Viajeros al tren», «El tren de todos los días»
    license: rights-reserved-credited
  - id: pitis-2026
    src: ./pitis-2026.jpg
    alt: >-
      Un cartel colgado de la marquesina de Pitis, con un tren en la vía y
      viajeros en el andén.
    caption: Pitis, 2026.
    date: '2026'
    place: Pitis
    author: Gonzalo Vázquez Hidalgo
    contributor: gonzalo-vazquez-hidalgo
    license: rights-reserved-credited
  - id: aravaca-2026
    src: ./aravaca-retired.jpg
    alt: >-
      Un cartel desmontado, apoyado en el suelo del andén de Aravaca.
    caption: Aravaca, junio de 2026. Ya desmontado.
    date: '2026-06'
    place: Aravaca
    author: '@David_82C'
    sourceUrl: https://x.com/David_82C/status/2069312279259062477
    license: rights-reserved-credited
  - id: unidad-preservada
    src: ./unidad-preservada.jpg
    alt: >-
      La línea flip-dot, sin el resto del cartel, encendida sobre una
      estantería.
    caption: La línea PI-T100-M recuperada, de nuevo en marcha.
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    sourceUrl: https://github.com/oierlauzi/renfe-flipdot-re
    license: cc-by-sa-4.0
  - id: cantoblanco-noche-2017
    src: ./cantoblanco-anden-2.jpg
    alt: >-
      Un cartel colgado de la marquesina de Cantoblanco Universidad, de noche,
      con la fila de LED encendida.
    caption: Cantoblanco Universidad, diciembre de 2017.
    date: '2017-12'
    place: Cantoblanco Universidad
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/SHmHdnw9mZWJQ2ceA
    source: Google Maps
    license: rights-reserved-credited
  - id: cantoblanco-2023
    src: ./cantoblanco-anden-1.jpg
    alt: >-
      Un cartel colgado bajo la marquesina del andén de Cantoblanco
      Universidad.
    caption: Cantoblanco Universidad, septiembre de 2023.
    date: '2023-09'
    place: Cantoblanco Universidad
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/dSHDW57rH9D2dCTV7
    source: Google Maps
    license: rights-reserved-credited
  - id: el-goloso
    src: ./el-goloso-anden.jpg
    alt: >-
      Dos carteles sobre postes en el andén de El Goloso, con un reloj de
      estación entre ambos.
    caption: El Goloso. Un cartel por vía, con el reloj en medio.
    place: El Goloso
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/8u8ANUAXZNPJ1wGW9
    source: Google Maps
    license: rights-reserved-credited
  - id: tres-cantos-nieve-2021
    src: ./tres-cantos-anden.jpg
    alt: >-
      Dos carteles sobre postes, con un reloj entre ambos, en el andén nevado
      de Tres Cantos.
    caption: Tres Cantos, enero de 2021.
    date: '2021-01'
    place: Tres Cantos
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/9JGHJGjsfDJ6J5rG6
    source: Google Maps
    license: rights-reserved-credited
  - id: delicias-2016
    src: ./delicias-2016.jpg
    alt: >-
      Dos carteles encendidos, uno en cada andén de Delicias, vistos desde
      una pasarela, con un tren de Cercanías en la vía.
    caption: Delicias, marzo de 2016.
    date: '2016-03-05'
    place: Delicias
    author: Malopez 21
    sourceUrl: https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_de_Delicias_(Cercan%C3%ADas_Madrid),_andenes.JPG
    source: Wikimedia Commons
    license: cc-by-sa-4.0
  - id: cercedilla
    src: ./cercedilla-anden.jpg
    alt: >-
      Un cartel sobre poste en el andén de Cercedilla, junto a un tren de
      Cercanías.
    caption: Cercedilla, octubre de 2022. Con «Próximo tren» en la cabecera.
    date: '2022-10'
    place: Cercedilla
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/4XuWXL4N5oVgrRrY9
    source: Google Maps
    license: rights-reserved-credited
  - id: los-molinos
    src: ./los-molinos-anden.jpg
    alt: >-
      Un cartel al fondo del andén de Los Molinos, junto al edificio de la
      estación.
    caption: Los Molinos, agosto de 2017.
    date: '2017-08'
    place: Los Molinos
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/6cyyfnfLU3qHJVqU7
    source: Google Maps
    license: rights-reserved-credited
  - id: collado-mediano
    src: ./collado-mediano-anden.jpg
    alt: >-
      Un cartel sobre poste en el andén de Collado Mediano, apagado.
    caption: Collado Mediano, enero de 2020.
    date: '2020-01'
    place: Collado Mediano
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/sXeBukT8xyDEJcEH6
    source: Google Maps
    license: rights-reserved-credited
  - id: galapagar
    src: ./galapagar-anden.jpg
    alt: >-
      Un cartel sobre poste en el andén de Galapagar-La Navata.
    caption: Galapagar-La Navata.
    place: Galapagar-La Navata
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/ZfKrVdkBpczTezoz9
    source: Google Maps
    license: rights-reserved-credited
  - id: mostoles-1994
    src: ./mostoles-1994.jpg
    alt: >-
      Un viajero leyendo, sentado en un banco del andén de Móstoles, con un
      tren de Cercanías al fondo y un cartel colgado de la marquesina.
    caption: Móstoles, con el cartel aún en montaje. Publicada en mayo de 1994.
    date: '1994-05'
    place: Móstoles
    author: Vía Libre
    source: Revista Vía Libre, mayo de 1994
    license: rights-reserved-credited
cover: via-libre-1997
references:
  - title: renfe-flipdot-re. Ingeniería inversa de un teleindicador PAGE Ibérica PI-T100-M
    author: Oier Lauzirika Zarrabeitia
    date: '2026'
    url: https://github.com/oierlauzi/renfe-flipdot-re
    note: La electrónica, el firmware, el juego de caracteres y el protocolo de una línea PI-T100-M recuperada.
  - title: Teleindicadores de andén electromagnéticos
    publication: Vía Libre
    date: '1997-03'
    note: Apartado de un reportaje sobre la información al viajero en Cercanías, con la descripción del cartel por José María Navarro, de PAGE Ibérica.
  - title: Viajeros al tren. El tren de todos los días
    author: RTVE
    date: '1999-07-06'
    url: https://www.rtve.es/play/videos/viajeros-al-tren/tren-todos-dias-06-07-1999-caminero/
    note: Hacia el minuto 3:18, un cartel en servicio.
replica:
  id: page-iberica-anden-electromagnetico
  poster:
    text: CHAMARTIN
    min: 6
    via: 1
    led: 'PARA EN: ATOCHA'
stage: article
---

Cartel de andén de Renfe Cercanías Madrid: una caja negra con el destino del
próximo tren y los minutos que faltan en una línea
[flip-dot](../../tecnologias/flip-dot/) de 16 caracteres, y sus paradas en una
fila de [LED](../../tecnologias/led/) debajo. La etiqueta de la línea es de
[PAGE Ibérica](../../fabricantes/page-iberica/), y su electrónica, de
[Telenorma](../../fabricantes/telenorma/). Se instaló desde 1994; a noviembre
de 2026 solo se sabe de los de Méndez Álvaro en servicio.

Es el más extendido de su
[familia](../../familias/page-iberica-electromagneticos-cercanias-madrid/),
que cuenta lo que comparte con los demás. En la misma caja hay una
[versión con matriz continua](../page-iberica-anden-continuo/), una
[sin fila de LED](../page-iberica-anden-sin-led/) y otra
[de dos vías](../page-iberica-anden-dos-vias/).

## Cómo es

Los rótulos «Vía», «Próxima Llegada» y «min.» son vinilos fijos sobre una
chapa montada detrás del cristal, y el número de vía, otro vinilo. Entre
ellos va la línea flip-dot, con un tubo fluorescente que la ilumina de noche,
y debajo, la fila de LED.

### La línea flip-dot: PI-T100-M

La designación PI-T100-M no es del cartel entero, sino de la línea flip-dot
que lleva dentro. La etiqueta de su chasis dice: PAGE Ibérica, S.A., Tres
Cantos (Madrid); modelo PI-T100-M; función «MAESTRA»; «1 línea de texto.
Módulos de PLACA MÓVIL de 100 mm».

Una unidad se ha recuperado y documentado en el proyecto
[renfe-flipdot-re](https://github.com/oierlauzi/renfe-flipdot-re). Tiene 16
caracteres de 5 × 7 puntos, 560 en total, con los módulos montados por
parejas en ocho placas portadoras. Su electrónica y su panel son de
Telenorma, como se cuenta en la
[familia](../../familias/page-iberica-electromagneticos-cercanias-madrid/#quién-los-hizo),
y su EPROM lleva una pegatina que dice `TELENORMA 18 JUN 96`. La fila de LED
no forma parte de la línea, y no se conserva en esa unidad.

Sus medidas, tomadas sobre la unidad recuperada:

| Parte | Medida |
| --- | --- |
| Ancho | 161 cm, más unas orejas de bastidor de 3 cm a cada lado, que el marco del cartel tapa una vez montada |
| Alto | 20 cm. La cara frontal está inclinada y mide 20,5 cm de arriba abajo |
| Caracteres | Huecos de 8 cm de ancho por 11 cm de alto en la chapa de la cara, medidos sobre la inclinación, uno cada 9 cm. Los módulos, detrás, son unos milímetros más pequeños |
| Márgenes | 9 cm antes del primer carácter y 9 cm después del último, que son el sitio del «min.»; sobre la cara, 4 cm por encima de los huecos y 5,5 cm por debajo |
| «min.» | 9 cm de ancho; la «i», 5 cm de alto |
| Tubo fluorescente | 150 cm de largo y unos 2,5 cm de diámetro, centrado, con un portalámparas giratorio de unos 1,5 cm en cada extremo |
| Reflector | 2,5 cm de alto desde la parte inferior y 153 cm de largo: tapa la mitad inferior del tubo y los portalámparas |

## Qué muestra

En marzo de 1997, José María Navarro, de PAGE Ibérica, lo describía así en
*Vía Libre*:

> En los andenes anuncia en un panel, con una línea de excitación
> electromagnética, qué tren va a llegar y cuántos minutos falta para su
> detención en la parada, y en otra línea de texto móvil, de diodos,
> información sobre las estaciones sucesivas donde el tren va a tener las
> siguientes paradas.

Como «min.» es un rótulo fijo, la línea se compone con el destino a la
izquierda y la cifra empujada al extremo derecho. Según renfe-flipdot-re, es
una convención de quien enviaba el texto, no algo que el cartel sepa: la
línea de 16 caracteres le llega ya hecha por su enlace serie RS-422 de 7
bits.

«Viajeros al tren», de RTVE, muestra en 1999 unos segundos de uno en
servicio: por la fila de LED pasan sin pausas las paradas que le quedan al
tren, separadas por comas, a unas cincuenta columnas de puntos por segundo.

## Dónde y cuándo

Las fotografías más antiguas que se conocen son de 1994, el año de la
instalación piloto de la línea C-5: una de Embajadores y otra de Móstoles,
publicada en mayo, con el cartel todavía en montaje. Las siguientes, de
Móstoles y Villalba, son de 1997. Cuelga de la marquesina o va sobre un poste, y en El Goloso y Tres
Cantos, por parejas, uno por vía, con un reloj de estación entre ambos.

El de Pitis se fotografió en servicio en 2026; en junio de ese año se
fotografió otro ya desmontado en el andén de Aravaca. A noviembre de 2026,
los únicos que se sabe que siguen en servicio están en Méndez Álvaro, en la
línea C-5.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
