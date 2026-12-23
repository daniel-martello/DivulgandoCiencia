---
aliases:
  - "/los-mundos-alienigenas-con-mas-potencial-para-la/"
  - "/los-mundos-alienigenas-con-mas-potencial-para-la-vida/"
title: "¿Parecido a la Tierra significa habitable?"
date: 2026-12-23
categories:
  - "astrobiologia"
  - "astronomia"
coverImage: "portada.jpg"
---

Cada tanto aparece un titular que anuncia "el planeta más parecido a la Tierra". Casi siempre, detrás hay un número: el **Índice de Similitud con la Tierra**, o ESI por sus siglas en inglés. Va de 0 a 1, y la Tierra vale 1.

Es tentador leerlo como una nota: cuanto más alto, más chances de encontrar vida. Pero el ESI no mide eso. Y la mejor prueba la tenemos acá al lado, en Venus.

## Qué mide el ESI

El índice se presentó en 2011 y compara un planeta con la Tierra en cuatro cosas: el radio, la densidad, la velocidad de escape (cuánto cuesta vencer su gravedad) y la temperatura de la superficie.

El problema es que de un exoplaneta casi nunca conocemos todo eso, y mucho menos la temperatura de su superficie. Por eso el Laboratorio de Habitabilidad Planetaria (PHL) de la Universidad de Puerto Rico usa una versión simplificada, que solo necesita dos datos: el radio del planeta (R) y la cantidad de luz que recibe de su estrella (S), ambos comparados con los de la Tierra.

$$ESI = 1 - \sqrt{\frac{s^2 + r^2}{2}}$$

$$s = \frac{S-1}{S+1} \qquad r = \frac{R-1}{R+1}$$

Con esa cuenta se arma el ranking de [los 10 exoplanetas más parecidos a la Tierra]({{< relref "posts/los-10-exoplanetas-mas-parecidos-a-la-tierra-2020" >}}). Dos números, nada más. En la fórmula no hay aire, ni agua, ni química.

## La prueba de Venus

![Venus reconstruido con los datos de radar de la sonda Magallanes. Crédito: NASA/JPL](images/venus.jpg)

Imaginemos que unos astrónomos de otra estrella descubren Venus y le aplican la fórmula. Verían un planeta con el 95% del tamaño de la Tierra, que recibe 1,9 veces la luz que recibimos nosotros. El resultado es un ESI de **0,78**: muy cerca del 0,8 a partir del cual el PHL considera a un planeta similar a la Tierra.

Pero en la superficie de Venus hay 467 °C, suficiente para derretir plomo, y una presión 93 veces mayor que la nuestra. Su atmósfera de dióxido de carbono atrapa el calor en un efecto invernadero descontrolado.

Cuando se usa la versión completa del índice, con la temperatura real de la superficie, Venus se desploma a **0,44**. El planeta es el mismo. Lo que cambió es que ahora sabemos cómo es su atmósfera. Y ese es justo el dato que nos falta en casi todos los exoplanetas rocosos.

![Comparación del ESI de Teegarden b, TRAPPIST-1 d, TRAPPIST-1 e, Venus, LHS 1140 b y Marte](images/esi-comparado.png)

## Lo que el ESI deja afuera

**La atmósfera.** Puede convertir un planeta templado en un horno, como Venus, o faltar y dejarlo seco y helado. Es lo más importante y lo que menos conocemos.

**El agua.** Estar en la "zona habitable" quiere decir que podría haber agua líquida si el planeta tiene la atmósfera adecuada. No quiere decir que la haya.

**El carácter de la estrella.** Casi todos los planetas con ESI alto giran alrededor de enanas rojas, estrellas chicas y frías que suelen tener llamaradas violentas. TRAPPIST-1 lanza unas seis por día. Sus planetas están muy cerca, y esa radiación puede arrancarles la atmósfera de a poco.

![Ilustración de una enana roja con una llamarada, junto a un planeta hipotético. Crédito: NASA/ESA/STScI/G. Bacon](images/llamarada.jpg)

**La rotación.** A esa distancia, lo más probable es que el planeta le muestre siempre la misma cara a su estrella: día eterno de un lado y noche eterna del otro.

**La incertidumbre.** El número parece preciso, pero a veces no lo es. El primero del ranking, Teegarden b (0,97), nunca se vio pasar por delante de su estrella, así que nadie midió su tamaño. Se lo estima a partir de su masa mínima. Por eso el valor cambia según quién haga la cuenta: el equipo que volvió a medir el planeta en 2024 le dio 0,90. Además, está casi en el límite: según qué medición de la luz que recibe se use, los modelos lo muestran habitable o convertido en otro Venus.

También falla en el otro sentido. En la tabla original de 2011, la Luna saca 0,56, mientras que Europa saca 0,26 y Encélado 0,09. Sin embargo, esas dos lunas tienen océanos bajo el hielo y están entre [los mejores lugares para buscar vida en el sistema solar]({{< relref "posts/mejores-candidatos-para-encontrar-vida" >}}).

Nada de esto vuelve inútil al ESI. Sirve como primer filtro, para elegir qué mirar entre miles de planetas. El error es usarlo como veredicto.

## Entonces, ¿dónde conviene buscar?

Para buscar vida no alcanza con que un planeta sea prometedor. También tenemos que poder estudiarlo. El telescopio James Webb analiza la atmósfera de un planeta rocoso sobre todo cuando pasa por delante de su estrella: una parte de la luz atraviesa el aire del planeta y nos llega con la huella de sus gases. Para eso hace falta que el planeta transite, que esté cerca y que su estrella sea chica.

Con ese criterio, la lista cambia bastante.

### TRAPPIST-1 e: el más buscado

Está a 40 años luz, tiene el 92% del tamaño de la Tierra y recibe un 65% de la luz que recibimos nosotros. Su ESI es de 0,85, apenas el puesto 16, pero es uno de los planetas rocosos templados que mejor podemos estudiar.

En septiembre de 2025 se publicaron los resultados de sus primeros cuatro tránsitos vistos por el Webb. Descartan una atmósfera cargada de hidrógeno. Los datos son compatibles con una atmósfera rica en nitrógeno, como la nuestra, pero también con una roca pelada. Hubo un indicio de metano, aunque otro equipo advirtió que podría venir de la propia estrella.

Para salir de la duda, hay un programa para observar 15 tránsitos más, usando al planeta b, que parece no tener aire, como referencia para restar el efecto de la estrella.

Sus hermanos invitan a la cautela. En los planetas b y c no hay señales de una atmósfera gruesa. Y en el d, que tiene un ESI de 0,91, el Webb no encontró una atmósfera como la de la Tierra. El más "parecido" de la familia resultó menos prometedor que el e. En [Las 7 maravillas de TRAPPIST-1]({{< relref "posts/sistema-planetario-trappist-1" >}}) conté cómo es el sistema completo.

### LHS 1140 b: el que el ranking esconde

Está a 49 años luz, es un 73% más grande que la Tierra, tiene 5,6 veces su masa y recibe menos de la mitad de luz. Con la fórmula simplificada, su ESI da 0,66: menos que Venus y casi lo mismo que Marte.

Y sin embargo es uno de los candidatos más interesantes. Su densidad es menor que la que tendría un planeta de roca y hierro de ese tamaño, y una explicación es que entre el 9 y el 19% de su masa sea agua. Podría ser un mundo helado con un océano líquido en la zona que mira a la estrella.

¿Tiene atmósfera? En julio de 2026, un equipo anunció en la revista *Science* que había visto helio escapando del planeta, lo que sería la primera prueba de una atmósfera en un mundo rocoso de la zona habitable. Un mes después, varios análisis de cuatro tránsitos vistos por el Webb no encontraron ese helio. La discusión sigue abierta, y el Webb tiene previsto observarlo nueve veces cuando pasa por detrás de su estrella.

### Los que todavía no podemos estudiar bien

- **Proxima b**, a 4,2 años luz, es el más cercano de todos. Pero no pasa por delante de su estrella, que además es muy activa: en 50 horas de observación se le contaron 463 llamaradas.
- **Teegarden b**, a 12,5 años luz, tampoco transita.
- **TOI-700 d**, a unos 100 años luz, tiene casi el tamaño de la Tierra. Transita, pero la señal de su atmósfera sería demasiado débil para el Webb.
- **Kepler-442 b** gira alrededor de una enana naranja, una estrella más parecida al Sol. Un estudio de 2021 encontró que era el único de los planetas analizados que se acercaba a recibir la luz necesaria para sostener una gran biosfera con fotosíntesis. El problema es que está a unos 1200 años luz.

Para algunos de ellos habrá que esperar a la próxima generación. El Telescopio Extremadamente Grande (ELT), en Chile, planea sus primeras observaciones científicas para fines de 2030. Y el [Observatorio de Mundos Habitables]({{< relref "posts/los-4-telescopios-espaciales-de-los-proxima-decada" >}}) de la NASA buscaría, desde la década de 2040, planetas como el nuestro alrededor de estrellas como el Sol.

## Una lección de paciencia

Aunque un día encontremos una atmósfera, faltará interpretarla. En 2023 se habló de un posible gas asociado a la vida en [K2-18 b]({{< relref "posts/jwst-descubre-un-gran-candidato-para-la" >}}), y en 2025 el mismo grupo dijo tener indicios más fuertes. Después, otros investigadores probaron más de 90 modelos y vieron que muchos explicaban los datos igual o mejor, sin necesidad de ese gas.

En marzo de 2026, un equipo de la Universidad de Cornell publicó un catálogo con 45 planetas rocosos, o que podrían serlo, en la zona habitable. Es una lista de lugares donde mirar, no de lugares habitados. Hasta hoy no confirmamos en ninguno de ellos una atmósfera como la nuestra ni agua en la superficie.

El ESI responde una pregunta sencilla: ¿cuánto se parecen el tamaño y la luz de ese planeta a los de la Tierra? La pregunta que de verdad nos importa es otra. Para contestarla no alcanza con dos números: hay que ver el aire.

---

**Fuentes**

- ESI: [PHL, Universidad de Puerto Rico](https://phl.upr.edu/projects/earth-similarity-index-esi) y [Tasker y otros, 2017](https://arxiv.org/abs/1708.01363), sobre por qué no hay que leerlo como habitabilidad. El 0,78 de Venus, el 0,65 de Marte y el 0,66 de LHS 1140 b son cálculos propios con la fórmula simplificada.
- Venus: [NASA](https://science.nasa.gov/venus/venus-facts/)
- Teegarden b: [mediciones de 2024](https://arxiv.org/abs/2402.00923) y [modelos de clima, 2025](https://arxiv.org/abs/2510.11940)
- TRAPPIST-1: [planeta e](https://arxiv.org/abs/2509.05407), [programa de 15 tránsitos](https://arxiv.org/abs/2512.07695), [dudas sobre el metano](https://earthsky.org/space/methane-atmosphere-on-trappist-1e-exoplanets-webb-telescope-astrobiology/), [planeta d](https://esawebb.org/news/weic2516/), [planetas b y c](https://arxiv.org/abs/2509.02128) y [llamaradas](https://www.colorado.edu/today/2025/12/04/new-research-flares-hot-tempered-star-could-inform-search-habitable-planets)
- LHS 1140 b: [posible mundo de agua](https://arxiv.org/abs/2406.15136), [anuncio del helio](https://arxiv.org/abs/2607.14326) y [búsqueda con el Webb](https://arxiv.org/abs/2608.19120)
- Otros candidatos: [llamaradas de Próxima](https://www.centauri-dreams.org/2025/04/01/a-multiwavelength-look-at-proxima-centauris-flares/), [TOI-700 d](https://arxiv.org/abs/2001.00955), [Kepler-442 b](https://www.ras.ac.uk/news-and-press/research-highlights/earth-biospheres-other-planets-may-be-rare) y [catálogo de 45 planetas](https://www.eurekalert.org/news-releases/1120582)
- K2-18 b: [Universe Today](https://www.universetoday.com/articles/how-the-evidence-for-alien-life-on-k2-18-b-evaporated)
- Imagen de portada: ilustración de TRAPPIST-1 y sus planetas. NASA, ESA, CSA, STScI, Joseph Olmsted (STScI)
