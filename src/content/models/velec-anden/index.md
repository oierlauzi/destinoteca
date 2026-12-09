---
name: Indicador de andén de Velec, suburbanos de Lisboa
alsoKnownAs:
  - Indicador de andén de SAGEM
  - Indicador de andén de la línea de Sintra
summary: >-
  Caja negra de doble cara con la hora y el destino del próximo tren en
  módulos de puntos electromagnéticos y, al lado, una pantalla de tubo con
  las paradas y el tren siguiente. En la línea de Sintra y en la de Fertagus.
kind: platform-indicator
technologies:
  - flip-dot
  - crt
transportModes:
  - rail
features:
  - double-sided
  - printed-legends
manufacturers:
  - ref: velec
    role: manufacturer
  - ref: sagem
    role: manufacturer
operators:
  - ref: refer
    role: owner
    to: 2015
  - ref: infraestruturas-de-portugal
    role: owner
    from: 2015
families:
  - suburbanos-de-lisboa
countries:
  - pt
years:
  from: 1999
  circa: true
status: in-service
locations:
  - site: pt/lisboa-rossio
    status: in-service
    note: >-
      Con la placa de Velec. Cuelgan sobre los andenes, uno por andén y de dos
      en dos, con relojes de Bodet debajo.
  - site: pt/sintra
    status: in-service
    note: >-
      Con la placa de SAGEM y sin número de andén. La etiqueta de uno dice
      fabricado en septiembre de 1999.
  - site: pt/campolide
    status: in-service
    note: Con el número 4.
  - site: pt/sete-rios
    status: in-service
  - site: pt/entrecampos
    status: in-service
    note: En los andenes 3 y 4, con un reloj de LED rojos entre los dos.
  - site: pt/roma-areeiro
    status: in-service
    note: >-
      Con «PARTIDA» en lugar de «HORA», pantalla en color y un reloj de LED
      rojos encima.
  - site: pt/benfica
    status: in-service
  - site: pt/santa-cruz-damaia
    status: in-service
  - site: pt/reboleira
    status: in-service
  - site: pt/amadora
    status: in-service
  - site: pt/queluz-belas
    status: in-service
  - site: pt/monte-abraao
    status: in-service
    note: Vistos por el autor del archivo en diciembre de 2026; sin fotografía.
  - site: pt/rio-de-mouro
    status: in-service
  - site: pt/mira-sintra-melecas
    status: in-service
    note: Con la placa de SAGEM y sin número de andén.
  - site: pt/merces
    status: in-service
    note: Vistos por el autor del archivo en diciembre de 2026; sin fotografía.
  - site: pt/algueirao-mem-martins
    status: in-service
  - site: pt/portela-de-sintra
    status: in-service
  - site: pt/pragal
    status: in-service
    note: Línea de Fertagus, con un reloj de LED rojos al lado.
  - site: pt/corroios
    status: in-service
    note: Línea de Fertagus.
  - site: pt/foros-de-amora
    status: in-service
    note: Línea de Fertagus.
  - site: pt/fogueteiro
    status: in-service
    note: Línea de Fertagus.
variants:
  - id: velec
    name: Placa de Velec
    description: Como los de Rossio, con el número de andén impreso.
    replicaPreset: { marca: velec, anden: '3' }
  - id: sagem
    name: Placa de SAGEM
    description: Como el de Sintra, sin número de andén.
    replicaPreset: { marca: sagem, anden: '' }
photos:
  - id: sintra-andenes
    src: ./sintra-andenes.jpg
    alt: >-
      Un indicador negro, con una ventana de puntos amarillos a la izquierda y
      una pantalla verdosa a la derecha, sobre un poste en el andén de Sintra,
      con un tren rojo al fondo.
    caption: Sintra, diciembre de 2026.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-ventana
    src: ./rossio-ventana.jpg
    alt: >-
      La ventana de un indicador vista desde abajo, con los rótulos impresos,
      los módulos de puntos y el número de andén en un recuadro.
    caption: Lisboa-Rossio, andén 3.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-modulos
    src: ./sintra-modulos.jpg
    alt: >-
      Primer plano de los módulos de puntos: cada carácter es una placa oscura
      con filas de cilindros, unos negros y otros amarillos.
    caption: Sintra. Los módulos de cerca.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-caracter
    src: ./sintra-caracter.jpg
    alt: >-
      Muy de cerca, tras el cristal, un módulo con sus cilindros en filas,
      casi todos con la cara amarilla a la vista, entre módulos con todos
      los cilindros en negro.
    caption: Sintra. Un carácter de cerca, cilindro a cilindro.
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-pantalla
    src: ./sintra-pantalla.jpg
    alt: >-
      La pantalla de un indicador, con dos columnas de nombres de estación en
      letras amarillas y, debajo, el tren siguiente.
    caption: Sintra. La pantalla, con las paradas y el tren siguiente.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-proximo-servicio
    src: ./sintra-proximo-servicio.jpg
    alt: >-
      La pantalla de un indicador de frente, con dos líneas de texto amarillo,
      y la placa de SAGEM en la esquina de la caja.
    caption: Sintra. Sin tren anunciado, la pantalla da la hora del próximo.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-placa-sagem
    src: ./sintra-placa-sagem.jpg
    alt: >-
      La esquina inferior de la caja de un indicador, junto a la pantalla, con
      una pequeña placa negra con el logotipo de SAGEM.
    caption: Sintra. La placa del fabricante.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: sintra-etiqueta
    src: ./sintra-etiqueta.jpg
    alt: >-
      Una etiqueta blanca sobre la caja negra de un indicador, con el
      logotipo de SAGEM, una dirección de Tourcoing y casillas con el modelo,
      el número de serie y la fecha de fabricación.
    caption: Sintra. La etiqueta de SAGEM en lo alto de la caja.
    date: '2026-12'
    place: Sintra
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: rossio-anden-5
    src: ./rossio-anden-5.jpg
    alt: >-
      Un indicador con el número 5 sobre un poste, con un reloj digital
      colgado debajo, al final de un andén de Rossio con un tren rojo.
    caption: Lisboa-Rossio, andén 5, con su reloj de Bodet debajo.
    date: '2026-12'
    place: Lisboa-Rossio
    author: Oier Lauzirika Zarrabeitia
    ownWork: true
    license: cc-by-sa-4.0
  - id: campolide
    src: ./campolide.jpg
    alt: >-
      Un indicador con el número 4 colgado de la marquesina de un andén, con
      vías y trenes al fondo.
    caption: Campolide.
    place: Campolide
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/mB9jR4AHRp83PHUUA
    source: Google Maps
    license: rights-reserved-credited
  - id: melecas
    src: ./melecas.jpg
    alt: >-
      Un indicador colgado bajo una marquesina curva, visto desde abajo, con
      la placa de SAGEM en la esquina de la caja.
    caption: Mira Sintra-Meleças.
    place: Mira Sintra-Meleças
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/dSZEbxN89RjVNFcV9
    source: Google Maps
    license: rights-reserved-credited
  - id: pragal
    src: ./pragal.jpg
    alt: >-
      Un indicador con el número 1 colgado de la marquesina de un andén largo,
      junto a un reloj de cifras rojas.
    caption: Pragal, en la línea de Fertagus.
    place: Pragal
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/AcxPrYFAuzGvdm5C7
    source: Google Maps
    license: rights-reserved-credited
  - id: sete-rios
    src: ./sete-rios.jpg
    alt: >-
      Un indicador colgado de la marquesina de un andén, junto a un tren
      parado y viajeros que caminan por el andén.
    caption: Sete Rios.
    place: Sete Rios
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/PyGDTy3yM9xVjA9V8
    source: Google Maps
    license: rights-reserved-credited
  - id: entrecampos
    src: ./entrecampos.jpg
    alt: >-
      Dos indicadores colgados de la cubierta sobre un andén lleno de
      viajeros, con una escalera mecánica en primer plano.
    caption: Entrecampos.
    place: Entrecampos
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/QGxvsh9fByP3KVRD9
    source: Google Maps
    license: rights-reserved-credited
  - id: roma-areeiro-noche
    src: ./roma-areeiro-noche.jpg
    alt: >-
      Un indicador colgado de un poste bajo la marquesina, con un reloj de
      cifras rojas encima, sobre un andén vacío de noche.
    caption: Roma-Areeiro, de noche.
    place: Roma-Areeiro
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/wm6fsSyKynVSy5Za6
    source: Google Maps
    license: rights-reserved-credited
  - id: roma-areeiro-tren
    src: ./roma-areeiro-tren.jpg
    alt: >-
      El mismo indicador y su reloj de cifras rojas, de noche, con un tren
      parado junto al andén.
    caption: Roma-Areeiro, con un tren en el andén.
    place: Roma-Areeiro
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/b5N2JJVqeQodgycu8
    source: Google Maps
    license: rights-reserved-credited
  - id: benfica
    src: ./benfica.jpg
    alt: >-
      Dos indicadores colgados de la marquesina curva, uno al borde de cada
      andén, sobre las vías.
    caption: Benfica.
    place: Benfica
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/mJtYyxwCZnpFj2R8A
    source: Google Maps
    license: rights-reserved-credited
  - id: santa-cruz-damaia
    src: ./santa-cruz-damaia.jpg
    alt: >-
      Un indicador colgado de la marquesina de un andén empedrado, con
      viajeros al fondo.
    caption: Santa Cruz-Damaia.
    place: Santa Cruz-Damaia
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/iiA8CXiazw1LUdwy5
    source: Google Maps
    license: rights-reserved-credited
  - id: reboleira
    src: ./reboleira.jpg
    alt: >-
      Un andén largo con un indicador colgado al fondo, bajo la marquesina, y
      un tren en la vía de al lado.
    caption: Reboleira.
    place: Reboleira
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/U5vqzKuFfbqfR3f5A
    source: Google Maps
    license: rights-reserved-credited
  - id: amadora
    src: ./amadora.jpg
    alt: >-
      Un indicador visto desde abajo, colgado de la estructura verde de una
      marquesina.
    caption: Amadora.
    place: Amadora
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/iQn7Kh32VMq4sDTs6
    source: Google Maps
    license: rights-reserved-credited
  - id: queluz-belas
    src: ./queluz-belas.jpg
    alt: >-
      Un indicador colgado bajo una marquesina, con un tren parado detrás.
    caption: Queluz-Belas.
    place: Queluz-Belas
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/jHeZyBpgZDtpmppG6
    source: Google Maps
    license: rights-reserved-credited
  - id: rio-de-mouro
    src: ./rio-de-mouro.jpg
    alt: >-
      Un indicador colgado bajo una marquesina, visto de cerca, junto a la
      placa del número de vía.
    caption: Rio de Mouro.
    place: Rio de Mouro
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/oEQW1wiwiqdD316QA
    source: Google Maps
    license: rights-reserved-credited
  - id: algueirao-mem-martins
    src: ./algueirao-mem-martins.jpg
    alt: >-
      Un indicador colgado sobre un andén con viajeros, junto a un tren
      parado.
    caption: Algueirão-Mem Martins.
    place: Algueirão-Mem Martins
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/B3RcxcLwLnhAiS639
    source: Google Maps
    license: rights-reserved-credited
  - id: portela-de-sintra
    src: ./portela-de-sintra.jpg
    alt: >-
      Un indicador visto de cerca y desde abajo, colgado de la estructura de
      una marquesina.
    caption: Portela de Sintra.
    place: Portela de Sintra
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/muQrg2EFiby1vExz6
    source: Google Maps
    license: rights-reserved-credited
  - id: fogueteiro
    src: ./fogueteiro.jpg
    alt: >-
      Un indicador colgado de una marquesina junto a un reloj de cifras rojas,
      sobre un andén vacío.
    caption: Fogueteiro, en la línea de Fertagus.
    place: Fogueteiro
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/8SfxZeF75om8oo7R6
    source: Google Maps
    license: rights-reserved-credited
  - id: foros-de-amora
    src: ./foros-de-amora.jpg
    alt: >-
      Un indicador y un reloj de cifras rojas colgados de la marquesina de un
      andén largo.
    caption: Foros de Amora, en la línea de Fertagus.
    place: Foros de Amora
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/L6Cy75qWtpgpfprs5
    source: Google Maps
    license: rights-reserved-credited
  - id: corroios
    src: ./corroios.jpg
    alt: >-
      Un indicador y un reloj de cifras rojas colgados bajo una marquesina,
      junto al letrero de la estación.
    caption: Corroios, en la línea de Fertagus.
    place: Corroios
    author: Usuario de Google Maps
    sourceUrl: https://maps.app.goo.gl/TSapqjyca7uRAdmm6
    source: Google Maps
    license: rights-reserved-credited
cover: sintra-andenes
references:
  - title: SA VELEC
    publication: societe.com (BODACC)
    url: https://www.societe.com/societe/sa-velec-315520601.html
    note: >-
      La sede de Velec en el 278 de la Chaussée Fernand Forest, Tourcoing, la
      misma dirección que la etiqueta de SAGEM, y la venta de su rama de
      transporte a SAGEM desde diciembre de 1997.
replica:
  id: velec-anden
stage: article
---

Es el indicador que cuelga en los andenes de la línea de Sintra, desde
Lisboa-Rossio hasta Sintra, y en los de la línea de
[Fertagus](../../familias/suburbanos-de-lisboa/), en la orilla sur del Tajo.
Lleva la placa de [Velec](../../fabricantes/velec/) o la de
[SAGEM](../../fabricantes/sagem/), y sigue en servicio.

## Cómo es

Es una caja negra, mucho más ancha que alta. En la mitad izquierda tiene
una ventana con rótulos impresos en amarillo limón: «HORA» arriba, con la
hora de salida en cuatro módulos y una «h» minúscula impresa entre las
horas y los minutos, y «DESTINO» debajo, con catorce módulos que ocupan casi
todo el ancho. La hora se escribe sin cero delante: «9h01».

Cada módulo es una placa oscura que sobresale del fondo, apenas más ancha
que el carácter, con cinco cilindros en cada una de sus siete filas. Cada
cilindro es negro por una mitad y amarillo por la otra, y gira media vuelta
para mostrar una u otra. Los caracteres no tienen remates, y la A tiene la
barra muy baja.

En los de Rossio, sobre el final del destino, va el número del andén
impreso en un recuadro, del mismo amarillo limón que los rótulos; el de
Sintra no lo tiene. Bajo la ventana corren tres bandas oscuras.

A la derecha, la pantalla de [tubo](../../tecnologias/crt/), monocroma, de
letras amarillo verdoso, altas y estrechas, escribe veinticuatro caracteres
por línea. Las siete primeras líneas llevan las paradas en dos columnas, la
izquierda primero, cada una tras un guion; los nombres se cortan a diez
letras, salvo los que tienen una abreviatura propia («AGUALV-CAC»,
«S.CR.-DAMA», «PORT.SINTR»). Cada línea conserva sus dos guiones aunque a
la columna de la derecha ya no le queden paradas. En la última, en letra
pequeña, «COMB.SEGUINTE:» presenta el tren siguiente del mismo andén, con
su destino y, tras una «H:» también pequeña, la hora sin separador:
«LISBOA-ROS H: 1850». Cuando no hay tren que anunciar, los módulos quedan
en blanco y la pantalla dice «PROXIMO SERVICO / NESTA LINHA AS 21:06».

La caja es de doble cara, con las dos caras iguales. La placa del
fabricante va en la esquina inferior derecha, bajo la pantalla: en los de
Rossio, el rótulo «VÉLEC» impreso en la caja, con el acento alargado sobre
las letras; en los de Sintra y de Meleças, una plaquita negra con el
logotipo de SAGEM.

Los de Roma-Areeiro son distintos. El rótulo de arriba dice «PARTIDA» en
lugar de «HORA», y la pantalla es en color: una franja azul arriba, que
empieza por «DESTINO», las paradas debajo y otra franja de color abajo. En
lo alto de la caja llevan un logotipo pequeño, que parece el de REFER.

## Dónde y cuándo

Hay uno por andén en las estaciones de la línea de Sintra, desde Rossio
hasta Sintra y Meleças, y en las de la línea de cintura entre Campolide y
Roma-Areeiro; también en las de Fertagus de la orilla sur. En Rossio
cuelgan con un reloj de [Bodet](../bodet-reloj-lisboa/) debajo, de dos en
dos de un [pórtico](../rossio-portico/) sobre dos andenes, o de uno
en uno del brazo de [un poste](../rossio-poste/) en su cabecera; los del
pórtico ya estaban en 1998. En
Entrecampos, Roma-Areeiro y las estaciones de Fertagus los acompaña un
reloj de cifras rojas.

La etiqueta de uno de Sintra dice SAGEM, en la dirección de Tourcoing que
había sido la de Velec, modelo AL220660000A1, número de serie 52 y fecha de
fabricación «0999»: septiembre de 1999.

## Lo que no se sabe

- **Cuándo se instalaron.** La única fecha es la de esa etiqueta.
- **Qué unidades hizo Velec y cuáles SAGEM**, y si las de Rossio son
  anteriores.
- **Quién hizo los de Roma-Areeiro**, y si son posteriores a los demás.
- **Cómo se elige el aviso de «próximo servicio»**: cuánto antes de la
  salida pasa la pantalla a anunciar el tren.
- **Cómo cambian los módulos**: en qué orden y a qué ritmo giran los
  cilindros.
- **Las medidas.** El dibujo está hecho con las proporciones de las
  fotografías.

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
