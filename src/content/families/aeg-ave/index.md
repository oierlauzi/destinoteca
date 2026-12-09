---
name: Teleindicadores de cristal líquido del AVE
summary: >-
  Las pantallas de cristal líquido de la línea de alta velocidad
  Madrid-Sevilla, abierta en 1992: dos indicadores de andén con la marca AEG
  y los tableros de los vestíbulos, que escribían de la misma manera.
manufacturers:
  - aeg
cover: aeg-anden-ave
references:
  - title: Viajeros al tren. El futuro viaje en tren
    author: RTVE
    date: '1999-08-03'
    url: https://www.rtve.es/play/videos/viajeros-al-tren/futuro-viaje-tren-lorenzo-mila-03-08-1999/
    note: Ciudad Real y Madrid-Puerta de Atocha, con los tres equipos.
  - title: AVE, a todo tren
    author: Fundación de los Ferrocarriles Españoles
    publication: YouTube
    url: https://www.youtube.com/watch?v=lHQAvCp9ai0
    note: Película promocional del AVE, con un primer plano de un indicador de andén.
  - title: Bienvenidos al AVE
    author: Fundación de los Ferrocarriles Españoles
    publication: YouTube
    url: https://www.youtube.com/watch?v=ol_iIjvX5YU
    note: Película promocional del AVE, con un primer plano de dos módulos.
  - title: Flüssigkristallanzeige unter Verwendung aneinanderreihbarer Moduln (DE 85 17 845 U1)
    author: Licentia Patent-Verwaltungs-GmbH
    date: '1985-06-14'
    url: https://patents.google.com/patent/DE8517845U1/de
    note: >-
      Modelo de utilidad de AEG con una columna de 22 segmentos, de
      proporciones como las de los módulos del AVE.
  - title: DE 85 17 845 U1, figuras 1 y 2
    author: Licentia Patent-Verwaltungs-GmbH
    date: '1985-06-14'
    url: https://oierlauzi.github.io/destinoteca/documentos/de8517845u1-dibujos.pdf
    note: >-
      Los dibujos del modelo, copiados del DPMA: la columna de 22 segmentos y
      un módulo con una M, una y y un 2 escritos en ella.
  - title: Geavision. LCD Komponenten / LCD Components
    author: AEG Gesellschaft für moderne Informationssysteme
    date: '2007'
    url: https://www.bhb.pt/en/images/Produtos/Energia/Sistemas_Informacao/Paineis_LCD/Segmentos/BROCHURE_GEAVISION_SEGMENT_VF.pdf
    note: >-
      La columna de Geascript Proportional, pp. 16-17 de la edición de 2007;
      el enlace lleva a la de 2015, que publica BHB.
  - title: 'buba: Bus- und Bahn-Anzeige'
    author: Chaos Computer Club Hamburg
    url: https://git.hamburg.ccc.de/CCCHH/buba
    note: Un tablero de AEG MIS gobernado con programas propios; su emulador dibuja Geascript Proportional.
---

Las pantallas de [cristal líquido](../../tecnologias/lcd/) de la línea de alta
velocidad Madrid-Sevilla, abierta en 1992. Los indicadores de andén llevan la
marca [AEG](../../fabricantes/aeg/) en el marco; a los tableros de los
vestíbulos no se les ve marca, pero escriben igual. Se conocen cuatro equipos:

- **El [indicador de andén](../../catalogo/aeg-anden-ave/)**: tres filas de
  cinco módulos, con un reloj de agujas al lado.
- **El [indicador de andén pequeño](../../catalogo/aeg-anden-pequeno/)**: casi
  cuadrado, con un módulo arriba y tres filas de dos debajo.
- **El [indicador de andén mediano](../../catalogo/aeg-anden-mediano/)**: una
  caja clara con el número de la vía, fotografiada en Sevilla-Santa Justa en
  1991 y 1992. Ni se le ha visto marca ni se lee lo que escribe.
- **El [tablero de vestíbulo](../../catalogo/aeg-vestibulo/)**: cinco filas de
  once módulos sobre una cara blanca, con los rótulos impresos en castellano e
  inglés.

## Cómo son

Los tres equipos que se ven de cerca están hechos de módulos de cristal
líquido del mismo ancho, puestos en fila, que escriben en oscuro sobre un cristal gris verdoso.

La banda que escribe no se divide en puntos, sino en columnas estrechas de
segmentos. Una letra junta varias columnas: la I usa una, casi todas tres, la
A y la M cuatro. Así el texto sale con letras de ancho variable, como en un
impreso, con hombros redondeados y trazos inclinados.

Contadas en las fotografías, hay módulos de unas 33 columnas, de 24 y de unas
19. Los de 33 escriben solo mayúsculas, en las dos filas bajas del indicador
de andén. Los de 24, con letras mayores, van en la fila de arriba de ese
indicador y en el pequeño. Los de 19 son los del tablero, con minúsculas y
tildes. El dibujo de las letras es el mismo en todos.

En los indicadores de andén, entre dos módulos queda una franja clara de casi
una columna. En los tableros los módulos se tocan, y solo los separa una raya
oscura.

### De dónde viene la columna

En 1985 Licentia, la sociedad de patentes de AEG, registró en Alemania el
modelo de utilidad [DE 85 17 845 U1](https://patents.google.com/patent/DE8517845U1/de)
([dibujos](https://oierlauzi.github.io/destinoteca/documentos/de8517845u1-dibujos.pdf)).
Describe una pantalla de cristal líquido para estaciones, aeropuertos y
ferias, hecha de módulos que se encadenan. Cada módulo lleva columnas iguales
de 22 segmentos, cortados por arcos y diagonales, para escribir con letras de
ancho variable.

Sus proporciones encajan con las de los módulos del AVE: los cortes de la
columna caen a la altura de los trazos que muestran las fotografías (los
brazos de la E, la barra de la A, el pie de las letras), y coincide el alto de
una letra medido en columnas. Ningún documento dice que sea la misma.

En su catálogo de 2007 AEG vendía una columna parecida, la
[*Geascript Proportional*](../../tecnologias/geavision/), de 24 segmentos. Sus
cortes caen a otras alturas, y la A, la N y la E salen con otra forma que en
las fotografías del AVE.

## Cómo funcionaban

En las fotografías, cada dato empieza al principio de un módulo. El texto
corre letra a letra, con una columna libre entre dos letras, y pasa al módulo
siguiente aunque sea en mitad de una palabra, sin que ninguna letra quede a
caballo de dos módulos.

Muchas letras tienen una forma más ancha, con una columna de más. Cuando una
palabra se parte, el módulo que deja atrás suele llenarse hasta el final
ensanchando sus letras: en La Cartuja se fotografiaron palabras partidas así,
y en Ciudad Real, las letras ensanchadas.

## Dónde y cuándo

El indicador mediano colgaba ya en 1991 en Santa Justa, abierta ese año, y los
demás indicadores de andén se fotografiaron el día del viaje inaugural de la
línea, en 1992. RTVE filmó en 1999 los indicadores de andén y los tableros en
Madrid-Puerta de Atocha y Ciudad Real, y los tableros también en Sevilla-Santa
Justa.

## Lo que no se sabe

- **Quién hizo los tableros de vestíbulo y el indicador mediano.** Los
  tableros se atribuyen a AEG porque escriben igual que sus indicadores; el
  indicador mediano, porque se colgó en la misma línea.
- **Si la columna es la del modelo de 1985.** Las fotografías muestran los
  segmentos encendidos, nunca los cortes entre ellos.
- **Cuántas columnas exactas tienen los módulos.** Los bajos del indicador de
  andén, 33 o 34; los del tablero, 19 o 20.
- **Si hubo otros equipos de la serie.**
- **Cuándo se retiraron y qué los sustituyó.**

Si tienes fotografías o datos, [puedes aportarlos](../../contribuir/).
