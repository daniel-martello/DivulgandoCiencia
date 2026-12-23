---
aliases:
  - "/teoria-de-la-propagacion-de-las-ondas-de-radio-ecuacion-de-friis/"
title: "Teoría de la Propagación de las Ondas de Radio Frecuencia"
date: 2020-07-05
categories:
  - "telecomunicaciones"
  - "fisica"
coverImage: "image-32.png"
---

## **Ecuación** de **Transmisión** de Friis

Una antena isotrópica es aquella que irradia energía electromagnética por igual en todas las direcciones. La señal se propaga como superficie esférica creciente. Así la densidad de potencia S será función inversa de la distancia al cuadrado. Esto se debe a que el tamaño de la superficie esférica se incrementa con el cuadrado del radio de la esfera como consecuencia de que vivimos en un universo de 3 dimensiones físicas.

Si la antena no es isotrópica, tendrá una ganancia máxima Gt en una cierta dirección y la densidad de potencia S será:

![](images/image-20.png)

Una antena receptora colocada a una cierta distancia será capaz de recuperar señal en función de su área efectiva:

![](images/image-19.png)

El área efectiva de una antena es función del tipo de antena y de su área física. Se relaciona con la ganancia de la siguiente manera:

![](images/image-24.png)

Por lo tanto el área efectiva de la antena receptora Ar será:

![](images/image-25.png)

Y la potencia recibida Pr será:

![](images/image-17.png)

Reagrupando llegamos a la ecuación de transmisión de Friis:

![](images/image-28.png)

Donde:

- Pr: Potencia recibida (W)
- Pt: Potencia transmitida (W)
- Gt: Ganancia de la antena transmisora (sin unidades; no en decibeles)
- Gr: Ganancia de la antena receptora (sin unidades; no en decibeles)
- f: frecuencia de la señal transmitida (Hz)
- r: radio (distancia) (m)
- c: velocidad de la luz (3E8 m/s)

La ecuación vale en el espacio libre: antenas alejadas entre sí, bien orientadas una hacia la otra y sin obstáculos ni absorción en el camino.

A veces es conveniente expresar la ecuación de transmisión de Friis en función de las áreas efectivas en vez de las ganancias.

Recordamos que G es:

![](images/image-27.png)

Reemplazando Gr y Gt en la ecuación original llegamos a la versión de la ecuación en función de las áreas efectivas:

![](images/image-29.png)

Donde:

- Pr: Potencia recibida (W)
- Pt: Potencia transmitida (W)
- At: Área efectiva de la antena transmisora (m2)
- Ar: Área efectiva de la antena receptora (m2)
- f: frecuencia de la señal transmitida (Hz)
- r: radio (distancia) (m)
- c: velocidad de la luz (3E8 m/s)

El siguiente gráfico resume este análisis:

![](images/image-33.png)

Claramente la potencia recibida es función inversa del cuadrado de la distancia. Pero además se observa que también es función del cuadrado de la frecuencia. Función inversa cuando se la expresa en términos de ganancias de antenas y función directa cuando se la expresa en términos de áreas efectivas de antenas. Esto ocurre porque la ganancia y el área efectiva de una antena están relacionadas entre sí a través de la frecuencia: si una se mantiene constante, la otra cambia. Por lo tanto, en el espacio libre, la dependencia de la frecuencia en la cantidad de potencia recibida no es una consecuencia de las propiedades físicas de la propagación de las ondas sino de las antenas: de cuánto concentra la señal la transmisora y de cuánta señal capta la receptora.

Hay antenas como los dipolos, que deben ajustar su tamaño a la longitud de onda de la señal para poder recuperar la señal. A medida que la frecuencia aumenta, la longitud de onda se hace más pequeña, la antena debe hacerse físicamente más pequeña y, por ende, también se achica su área efectiva. Su ganancia, en cambio, se mantiene constante. Por lo tanto, su área efectiva disminuye con el cuadrado de la frecuencia:

![](images/image-45.png)

Otras antenas, como las parabólicas, tienen un tamaño físico fijo y su área efectiva es prácticamente constante con la frecuencia, por lo que su ganancia es función cuadrática de la frecuencia.

![](images/image-41.png)

Por lo tanto, dependiendo del tipo de antena que se utilice en el transmisor y en el receptor, veremos distintas posibilidades. En todos los casos suponemos que la potencia transmitida y la distancia no cambian, y que las parabólicas mantienen su tamaño.

Si la antena transmisora y la receptora son del tipo dipolo, como ocurre de forma simplificada en las redes celulares, entonces veremos que la señal recibida se atenúa con el cuadrado de la frecuencia:

![](images/image-42.png)

Si la antena transmisora y la receptora son del tipo parabólica, como ocurre en los enlaces de microondas o entre una sonda espacial y su antena en la Tierra, entonces veremos que la señal recibida se incrementa con el cuadrado de la frecuencia. Esto se debe a que la transmisora concentra más la energía en dirección a la receptora, mientras que la receptora la sigue captando con la misma área efectiva:

![](images/image-43.png)

Si las antenas transmisora y receptora son una de un tipo y otra de otro tipo, entonces la señal recibida será independiente de la frecuencia:

![](images/image-44.png)

Por lo tanto, en el espacio libre, la dependencia de la frecuencia existe, pero no se debe a la física de la radiopropagación sino a las características de las antenas. En la Tierra, en cambio, el medio también influye: el aire, la lluvia y los obstáculos atenúan más unas frecuencias que otras. Por ejemplo, el oxígeno del aire absorbe mucho las señales cercanas a los 60 GHz.
