---
title: "Como encontrar Exoplanetas"
date: 2020-05-17
categories:
  - "astronomia"
  - "astrobiologia"
coverImage: "portada-5-formas.jpg"
---

Existen 5 métodos principales para encontrar exoplanetas:

1. Velocidad radial
2. Tránsito
3. Imagen directa
4. Microlente gravitacional
5. Astrometría

Más del 90% de los exoplanetas descubiertos hasta la fecha se han detectado usando los 2 primeros métodos.

*Los videos de este post son de "5 Ways to Find a Planet" (crédito: NASA). Las cantidades de planetas que muestran son de 2020.*

**Velocidad radial**: este método mide el efecto Doppler de la luz de la estrella al moverse como consecuencia del giro del planeta en torno a ella. Este efecto Doppler se traduce en una velocidad radial de la estrella. La velocidad radial será función de la masa del planeta en comparación con la de la estrella y del radio orbital del planeta.

Cuando un planeta orbita una estrella, ambos cuerpos orbitan un centro común de masa. Este método mide la velocidad radial de la estrella mientras orbita el centro común de masa midiendo el efecto Doppler de su luz visible. El efecto Doppler es un fenómeno físico que se produce cuando un objeto que irradia una onda electromagnética (como la luz) se desplaza con respecto a un observador. Si el objeto se acerca al observador, la longitud de onda de la luz que emite se hace más pequeña (la frecuencia aumenta) en función de la velocidad del objeto. Si el objeto se aleja del observador, la longitud de onda de luz aumenta (la frecuencia disminuye). Por lo tanto, medimos los cambios de frecuencia de la luz del objeto en movimiento y los traducimos en velocidades.

Si la órbita es circular, la velocidad radial se caracterizará por una función sinusoidal del tiempo. Por lo tanto, el período de la función sinusoidal es el período de órbita tanto del planeta como de la estrella.

![](images/velocidad-radial.mp4)

El siguiente es un ejemplo calculado, para una estrella como el Sol:

![Velocidad radial de la estrella: sube y baja 4 m/s con un período de 157 días](images/grafico-velocidad.png)

Lo primero que vemos aquí es que el planeta que orbita esta estrella tiene un período orbital de 157 días. Usando la 3a ley de Kepler, podemos calcular la distancia orbital como:

a = P^(2/3) donde P es el período en años y a es el radio orbital medido en UA.

Esta forma abreviada es para una estrella con la masa del Sol; en otras, a³ = M x P², donde M es la masa de la estrella medida en masas solares.

a = (157/365)^(2/3) = 0,57 UA (una órbita entre la de Mercurio y la de Venus)

Luego podemos calcular la velocidad del planeta como:

vp = (2 x Pi x a) / P = (2 x 3,14 x 0,57 x 150E6 km) / (157 x 24 x 3600 s) --> vp = 39,6 km/s

De la medición obtenemos la velocidad radial de la estrella, que es de 4 m/s.

Usando la conservación del impulso, sabemos que mp x vp = me x ve. Podemos estimar la masa del planeta de la siguiente manera:

mp = (me x ve) / vp = (4/39600) x me --> mp = me / 9900

La masa del planeta será 9900 veces menor que la masa de la estrella, que se estima según su luminosidad y color. En este ejemplo la estrella es como el Sol, que tiene unas 333.000 masas terrestres:

mp = 333.000 / 9900 = 34 masas terrestres

En realidad, esta es la masa mínima del planeta: si vemos la órbita inclinada, la masa real es mayor.

**Tránsito**: en este método, medimos la reducción en la cantidad de luz que la estrella experimenta cuando el planeta transita frente a ella desde la perspectiva del observador. La reducción de la intensidad de la luz es proporcional a la relación entre el área circular del planeta y el área circular de la estrella, es decir, una función cuadrática de la relación entre sus tamaños.

![](images/transito.mp4)

El siguiente es un ejemplo calculado, para el mismo planeta del método anterior:

![Brillo de la estrella durante el tránsito: baja 0,25% durante 9,8 horas](images/grafico-transito.png)

Desde el gráfico del método de tránsito obtenemos que la atenuación del brillo (A) es de 0,25%, es decir, 0,0025. Luego podremos calcular el radio del planeta de la siguiente manera:

rp = re x sqrt(A) = re x sqrt(0,0025) --> rp = re / 20

Eso significa que el planeta es 20 veces más pequeño que su estrella.

Estimando el radio de la estrella en función de su luminosidad y color podemos obtener el radio del planeta.

Si además tenemos los datos de la medición de velocidad radial, podemos estimar el radio de la estrella multiplicando la velocidad del planeta por el tiempo de tránsito, suponiendo que el planeta cruza por el centro de la estrella.

El tiempo de tránsito fue de 9,8 h. Usando los datos del método anterior:

re = vp x Tt / 2 = 39,6 km/s x 9,8 x 3600 s / 2 = 698.500 km (casi igual al radio del Sol)

Entonces, el radio del planeta será:

rp = 698.500 km / 20 = 34.900 km (unos 5,5 radios terrestres)

Luego, teniendo la masa y el radio del planeta, se puede calcular su densidad media y con ella estimar la composición del planeta. La densidad de la Tierra es de 5,5 g/cm³, entonces:

densidad = 5,5 x 34 / 5,5³ = 1,1 g/cm³

Es una densidad muy baja para un planeta rocoso: este planeta tendría mucho gas, un poco como Neptuno (1,6 g/cm³).

Este método tiene una limitación: solo funciona si la órbita está alineada con nosotros, de modo que el planeta pase por delante de su estrella. Es el método de los telescopios espaciales [Kepler]({{< relref "posts/mission-kepler-para-el-descubrimiento-de" >}}) y [TESS]({{< relref "posts/satelite-tess-para-estudio-de-exoplanetas" >}}).

**Microlente gravitacional**: cuando una estrella pasa por delante de otra mucho más lejana, su gravedad actúa como una lupa y aumenta el brillo de la de atrás. Si la estrella de adelante tiene un planeta, aparece un pico extra de brillo.

![](images/microlente.mp4)

Este método es sumamente interesante porque no es tan sensible al tamaño y a la masa del planeta como lo son los 2 métodos anteriores. Pero tiene la desventaja de que esa alineación es muy rara y no se repite.

**Imagen directa**: a través de fotos. Es posible tomar fotos del planeta removiendo la poderosa luz de la estrella

![](images/imagen-directa.mp4)

**Astrometría:** minúsculos movimientos de la estrella en relación con estrellas vecinas producidos por la órbita del planeta. En diciembre de 2026, el telescopio espacial Gaia sumó miles de candidatos a planetas con este método, todavía sin confirmar.

![](images/astrometria.mp4)
