---
aliases:
  - "/1326-2/"
title: "Física de la aceleración"
date: 2010-05-09
categories:
  - "fisica"
  - "automoviles"
coverImage: "05DB197F-6CE2-4D3B-9401-035E872A7FE9.jpeg"
---

Visitando múltiples foros de autos me he encontrado con 2 temas recurrentes de debate. El primero es el viejo tema de si es más importante el Torque o la Potencia a la hora de acelerar. El segundo es la velocidad máxima que puede desarrollar un vehículo.

Viendo la enorme ignorancia que hay en el tema me he decidido a escribir este documento sobre la "física de la aceleración", donde demostraremos científicamente y con fórmulas matemáticas que en los procesos de aceleración los 2 parámetros más importantes son la potencia y peso mientras que en la determinación de la velocidad máxima son la potencia y la aerodinámica del vehículo.

También se presentarán fórmulas empíricas para el cálculo de tiempos de cuarto de milla, tiempos de 0-100 km/h y velocidad máxima y algunas simulaciones con el software CARTEST 2000.

## 1. Aceleración

Vamos a averiguar cuál es la aceleración de un vehículo por 3 caminos distintos.

### 1.1. El camino de la energía cinética

Un vehículo en movimiento tiene energía cinética, que está determinada por la siguiente fórmula:

$$E_{c} = \frac{1}{2} \cdot m \cdot V^{2}$$

Para acelerar es necesario que la velocidad varíe en el tiempo. Y al variar la velocidad, varía la energía cinética.

La variación de la velocidad en el tiempo es la aceleración,

$$a = \frac{\partial V}{\partial t} = \frac{V}{t}$$

Mientras que la variación de la energía en el tiempo es la potencia. En fórmulas:

$$P = \frac{\partial E_{c}}{\partial t}$$

$$P = \frac{\partial E_{c}}{\partial t} = m \cdot V \cdot \left( \frac{\partial V}{\partial t} \right) = m \cdot V \cdot a$$

La potencia será entonces:

$$P = m \cdot a \cdot V$$

Despejando la aceleración:

$$a = \frac{1}{m} \cdot \frac{P}{V}$$

**Esta fórmula nos muestra que para una determinada masa y una determinada velocidad (cualquiera), la aceleración será máxima cuando la potencia sea máxima.**

Veamos un poco más en detalle qué es la potencia.

### 1.2. El camino de la potencia

La potencia se define como el trabajo (W) por unidad de tiempo (t).

$$P = \frac{W}{t}$$

El trabajo (W) se define como el producto entre la fuerza (F) y la distancia (d) a través de la cual actúa esa fuerza.

![Trabajo: fuerza por distancia](images/trabajo.png)

$$W = F \cdot d$$

Reemplazando, la potencia será:

$$P = \frac{F \cdot d}{t}\Rightarrow P = F \cdot V$$

Despejando:

$$F = \frac{P}{V}$$

Recordemos que según la segunda ley de Newton:

$$F = m \cdot a$$

Por lo tanto:

$$a = \frac{F}{m}$$

Reemplazando F:

$$a = \frac{1}{m} \cdot \frac{P}{V}$$

**Nuevamente, esta fórmula nos muestra que para una determinada masa y una determinada velocidad (cualquiera), la aceleración será máxima cuando la potencia sea máxima.**

Y llegamos a la misma conclusión que por el camino de la energía cinética.

Veamos ahora qué es el torque y analizaremos en detalle por qué hay tanta confusión al respecto.

### 1.3. El camino del torque

La gran mayoría de la gente entiende con bastante precisión qué es el torque. El torque es la fuerza de rotación y se calcula como el producto entre la fuerza tangencial aplicada a cierta distancia del eje de rotación y dicha distancia.

![Torque: fuerza por distancia al eje](images/torque.png)

$$T = F \cdot d$$

Cuando un eje en rotación transmite un cierto torque este se convierte en una fuerza tangencial que dependerá del torque del eje y de la distancia del centro al eje a su borde, o lo que es lo mismo, del radio del eje o polea.

![Fuerza que produce un torque en el borde de una rueda](images/torque-rueda.png)

$$F = \frac{T}{d} = \frac{T}{r}$$

Nótese que, para un torque determinado, la fuerza será mayor cuanto menor sea el radio de la polea. De esto ya podemos inferir que un vehículo con ruedas pequeñas tendrá más fuerza que uno con ruedas grandes. Este es el motivo principal por el cual, las ruedas grandes son solo usadas en vehículos con motores que entreguen alto torque.

Los que defienden la posición de que es el torque del motor el parámetro que más importa para acelerar, se equivocan y este error surge porque es efectivamente el torque el que produce la aceleración, pero es el torque en la rueda, no el torque del motor. Y como veremos más adelante, el torque en la rueda depende del torque en el motor y de la velocidad de giro del motor, o sea de la potencia del motor. Veamos:

Nuevamente según la segunda ley de Newton:

$$F = m \cdot a$$

Por lo tanto:

$$a = \frac{F}{m}$$

Por lo tanto, para una determinada masa, la aceleración será proporcional a la fuerza aplicada por la rueda al piso.

Como vimos antes la fuerza es directamente proporcional al torque e inversamente proporcional al radio de la rueda, así que:

$$a = \frac{T_{r}}{m \cdot r_{r}}$$

Como puede verse, la aceleración del vehículo es efectivamente proporcional al torque en la rueda. Por ende, es máxima cuando el torque en la rueda es máximo.

Y aquí es donde se produce la mayoría de las veces la confusión.

Pues puede pensarse que el torque en la rueda es máximo cuando el torque en el motor es máximo y esto es cierto solamente para una relación de caja determinada (cambio determinado). Pero como la caja de cambios permite cambiar esta relación, este análisis es incompleto.

Al disponer de una caja de cambios, el máximo torque en la rueda no ocurrirá para el máximo torque en el motor sino para la máxima potencia del motor, como veremos más adelante. Pero antes veamos un poco qué es y qué hace una caja de cambios.

## 2. Caja de cambios

Los motores a explosión no poseen el torque suficiente para poner en movimiento un vehículo que se encuentra en reposo y al mismo tiempo, su velocidad de giro es muy alta para las velocidades de uso normal. Por esta razón es necesaria una caja de velocidades. La caja de velocidades es un transformador de torque y velocidad de giro.

Un cambio bajo (por ejemplo 3:1) permitirá una velocidad de giro de salida 3 veces menor que la de entrada y un torque de salida 3 veces mayor que el de entrada mientras que un cambio alto (por ejemplo 1:2) permitirá una velocidad de giro el doble de la de entrada y un torque de salida igual a la mitad del de entrada. Pero el producto entre el torque y la velocidad de giro se mantendrá siempre constante (asumiendo que la caja no posee pérdidas, lo cual no es estrictamente cierto, pero así lo asumiremos para el análisis, sin pérdida de validez).

![La caja de cambios transforma torque y velocidad de giro, pero la potencia no cambia](images/caja-de-cambios.png)

Por lo tanto:

$$T_{r} \cdot \omega_{r} = T_{m} \cdot \omega_{m}$$

El producto entre el torque y la velocidad de giro es la potencia, o sea, la potencia se conserva al pasar por la caja de velocidades (nuevamente, asumiendo que la caja no posee pérdidas):

$$P = T_{r} \cdot \omega_{r} = T_{m} \cdot \omega_{m}$$

Despejando T<sub>r</sub>:

$$T_{r} = \frac{T_{m} \cdot \omega_{m}}{\omega_{r}}$$

Ahora bien, volviendo a la ecuación de la aceleración:

$$a = \frac{T_{r}}{m \cdot r_{r}}$$

Y reemplazando T<sub>r</sub>:

$$a = \frac{T_{m} \cdot \omega_{m}}{m \cdot r_{r} \cdot \omega_{r}}$$

Pero la velocidad del vehículo es:

$$V = r_{r} \cdot \omega_{r}$$

Por lo tanto:

$$\omega_{r} = \frac{V}{r_{r}}$$

Reemplazando:

$$a = \frac{1}{m} \cdot \frac{T_{m} \cdot \omega_{m}}{V}$$

Aquí vemos lo que ya hemos dicho anteriormente, que la aceleración no solo es función del torque del motor sino también de la velocidad de giro del motor. Por lo tanto, la aceleración no es máxima cuando el torque del motor es máximo sino cuando el producto del torque del motor por la velocidad de giro del motor es máximo.

Como ya vimos:

$$P_{m} = T_{m} \cdot \omega_{m}$$

Por lo tanto:

$$a = \frac{1}{m} \cdot \frac{P_{m}}{V}$$

Es decir, que la aceleración es máxima cuando la potencia del motor es máxima.

Y llegamos por tercera vez a la misma conclusión, esta vez, deducida por el camino del torque.

La aceleración es función de la potencia del motor y no del torque, aun cuando el torque es responsable de la generación de potencia.

Sin embargo, la potencia no es el único ni el principal parámetro. La fórmula nos indica que también depende de la masa del vehículo. A menor masa, mayor aceleración.

Por eso, de forma más general lo correcto es decir que la aceleración de un vehículo será función directamente proporcional a la relación potencia/masa (o como comúnmente se expresa potencia/peso).

$$a \propto \frac{P_{m}}{m}$$

Nota: peso y masa se usan de manera intercambiable.

Ahora que ha quedado claro cuáles son los 2 parámetros más importantes a la hora de acelerar, busquemos una ecuación que nos diga aproximadamente cuál es el tiempo que un vehículo tardará en recorrer ¼ milla (400 m) o en llegar a 100 km/h, que son 2 de las formas más usuales de medir aceleración en un vehículo.

## 3. Fórmula del ¼ de milla y de 0-100 km/h

A continuación, analizaremos cómo obtener el tiempo necesario para cubrir una cierta distancia.

Como vimos:

$$F = m \cdot a$$

y

$$P = \frac{F \cdot d}{t} \Rightarrow P = F \cdot V\Rightarrow P = m \cdot a \cdot V$$

Por otro lado:

$$d = \frac{1}{2} \cdot a \cdot T^{2} \Rightarrow a = \frac{2 \cdot d}{T^{2}}$$

Reemplazando:

$$P = m \cdot \frac{2 \cdot d}{T^{2}} \cdot V$$

Pero:

$$V = \frac{d}{T}$$

Por lo tanto:

$$P = m \cdot \frac{2 \cdot d^{2}}{T^{3}}$$

Entonces:

$$T_{d} = \sqrt[3]{\frac{2 \cdot d^{2} \cdot m}{P}}$$

Para 400 m será:

$$T_{1/4\ \text{milla}} = 7{,}58 \cdot \sqrt[3]{\frac{m}{P}}$$

m: masa (peso) del vehículo con conductor expresada en kg

P: potencia promedio a la rueda durante el recorrido, expresada en CV (como aproximación, usaremos la potencia máxima a la rueda)

Como puede verse, el tiempo necesario para cubrir un cierto espacio es función directa de la raíz cúbica de la relación peso/potencia y para alcanzar una cierta velocidad es función directa de la relación peso/potencia.

Ej: Para un Bora 1.8T de 180 CV (155 CV a la rueda) y peso de 1320 kg + 75 kg de conductor típico + 20 kg de combustible será:

$$T_{1/4\ \text{milla}} = 7{,}58 \cdot \sqrt[3]{\frac{1415}{155}} = 15{,}8\ \text{s}$$

Esta fórmula es solo una aproximación, porque asume 2 cosas que no son ciertas: que la aceleración posee un valor constante y que la potencia promedio es igual a la máxima. Ambos errores se compensan en parte y por eso el resultado es razonable.

Es por esto que se han desarrollado ecuaciones empíricas tomadas de muestras lo suficientemente grandes de ejemplos reales. Una de las últimas y más precisas es la propuesta por la revista Road & Track, que ha llegado a estas ecuaciones usando curvas de aproximación de cuadrados mínimos usando cientos de tests:

$$T_{1/4\ \text{milla}} = 9{,}05 \cdot \left( \frac{m}{P} \right)^{0{,}2574}$$

$$T_{100\ \text{km/h}} = 0{,}76 \cdot \left( \frac{m}{P} \right) + 1{,}77$$

m: masa (peso) del vehículo con conductor expresada en kg

P: potencia máxima del motor en CV

Apliquémosla nuevamente al mismo vehículo:

$$T_{1/4\ \text{milla}} = 9{,}05 \cdot \left( \frac{1415}{180} \right)^{0{,}2574} = 15{,}4\ \text{s}$$

$$T_{100\ \text{km/h}} = 0{,}76 \cdot \left( \frac{1415}{180} \right) + 1{,}77 = 7{,}7\ \text{s}$$

Ahora bien, relacionando ambas llegamos a:

$$T_{1/4\ \text{milla}} = 9{,}71 \cdot \left( T_{100\ \text{km/h}} - 1{,}77 \right)^{0{,}2574}$$

Su recíproca es:

$$T_{100\ \text{km/h}} = \frac{{T_{1/4\ \text{milla}}\ }^{3{,}885}}{6851} + 1{,}77$$

Otra ecuación empírica que relaciona ambos tiempos es:

$$T_{1/4\ \text{milla}} = 8{,}28 + \sqrt{10{,}84 \cdot T_{100\ \text{km/h}} - 29{,}77}$$

Su recíproca es:

$$T_{100\ \text{km/h}} = 0{,}092 \cdot {T_{1/4\ \text{milla}}}^{2}-1{,}523 \cdot T_{1/4\ \text{milla}} + 9{,}046$$

Otra ecuación empírica que relaciona tiempos es:

$$T_{1/4\ \text{milla}} = 1{,}527 \cdot \left( T_{1/8\ \text{milla}} - 0{,}22 \right)$$

Su recíproca es:

$$T_{1/8\ \text{milla}} = 0{,}655 \cdot T_{1/4\ \text{milla}} + 0{,}22$$

Todas estas fórmulas utilizan como dato la potencia máxima (en este caso al motor).

Como veremos más adelante, la potencia de un motor (y por ende las de las ruedas) varía con la velocidad de giro de este, es decir, es en realidad una curva de potencia.

$$P(\omega) = f(\omega)$$

El valor máximo de esta curva es el que se utiliza normalmente para definir la performance del motor y es el que usan las fórmulas anteriores.

Pero como el motor necesita ir variando su velocidad de giro a medida que se pasan los cambios, veremos que el valor máximo de la potencia, si bien es un buen indicador, no es el mejor.

## 4. Curvas de potencia y torque del motor

La performance de los motores a explosión está definida mediante un par de curvas, la curva de torque en función de la velocidad de giro y la curva de potencia en función de la velocidad de giro (T(ω) y P(ω)).

Pero como vimos antes, el torque y la potencia no son parámetros independientes, están relacionados por la velocidad de giro, como puede verse en la siguiente ecuación:

$$P = \omega \cdot T$$

Por lo tanto, ambas curvas están completamente interrelacionadas. Tanto así, que no es necesario dar ambas, con solo conocer una, conoceremos la otra.

$$P_{m}(\omega) = \omega \cdot T_{m}(\omega)$$

Aquí puede verse una curva de torque de un motor genérico en función de la velocidad de giro:

![Curva de torque de un motor genérico](images/curva-torque.png)

Como puede verse, el torque de un motor decrece en ambos extremos de la gráfica, es decir, para bajas vueltas y para altas vueltas. El torque máximo se encuentra normalmente en la región media de vueltas.

Cuando la velocidad de giro es lo suficientemente alta, la eficiencia volumétrica disminuye, es decir, aparecen complicaciones para llenar los cilindros con mezcla y para liberar los gases de escape con suficiente rapidez. Esa es la razón por la cual el torque comienza a disminuir por encima de cierto régimen.

En bajas vueltas, el torque del motor (medido siempre con el acelerador a fondo) también es menor, por varias razones. La primera es que los cilindros se llenan peor: el aire entra con poca velocidad y los tiempos de apertura de las válvulas suelen estar pensados para regímenes más altos. Además, cada ciclo dura más, y por lo tanto se pierde más calor a través de las paredes del cilindro y más presión por las fugas entre el pistón y el cilindro. Y en los motores con turbocompresor, a bajas vueltas los gases de escape todavía no alcanzan para que el turbo entregue toda su presión.

La curva de potencia de ese mismo motor genérico es la siguiente:

![Curva de potencia de un motor genérico](images/curva-potencia.png)

Y como dijimos, es el producto entre la curva de torque y la curva de velocidad de giro (que siempre es una recta).

Como puede apreciarse, la curva de potencia crece aun cuando el torque comienza a disminuir. (7ma división de la gráfica en este caso). Esto ocurre porque al principio la velocidad de giro crece proporcionalmente más que el decrecimiento del torque. Por esta razón el máximo de potencia siempre ocurre para un régimen mayor (después de la 9na división de la gráfica, en este caso) que el máximo de torque. Nuevamente, esto siempre es así. Para cualquier motor.

Eventualmente, el decrecimiento del torque se hará abrupto y será proporcionalmente mayor al incremento de la velocidad de giro. Cuando esto ocurre, la potencia comenzará a disminuir.

Todo motor tiene un límite de seguridad en la velocidad de giro, al que se lo conoce como línea roja. Esta línea roja, se encuentra normalmente próxima y por encima del régimen de máxima potencia, típicamente entre 500 y 1000 rpm más.

En el proceso de aceleración de un vehículo, el motor transita diversos regímenes. Esto hace que la potencia (y el torque) instantáneo, cambie todo el tiempo. Cuando se pasa de un cambio a otro, el régimen baja y por ende la potencia del motor bajará. Cuánto bajará en cada cambio, dependerá de cuántas vueltas caiga el motor entre cambios (relaciones de caja) y también de la "forma de la curva".

Ya podemos imaginarnos entonces que el proceso de aceleración de un vehículo que utiliza caja de cambios no dependerá, como veníamos diciendo hasta ahora, de la potencia máxima del motor, sino de la forma de la curva de potencia, o lo que es lo mismo, dicho en otras palabras, dependerá de la potencia promedio puesta en las ruedas durante el proceso de aceleración.

Volviendo a la pregunta original, de qué factores determinan la aceleración de un vehículo, aquí tenemos la mejor respuesta:

La aceleración de un vehículo dependerá de la relación peso/potencia promedio puesta en las ruedas del vehículo durante el proceso de aceleración.

Esta interesante conclusión, nos demuestra que 2 vehículos de igual potencia máxima pueden tener aceleraciones bien distintas si sus pesos son distintos. Más aún, nos dice que 2 vehículos de igual potencia máxima e igual peso, pueden tener aceleraciones distintas, si sus curvas de potencias son distintas.

Veamos un ejemplo real de 2 vehículos que poseen la misma potencia máxima, pero aun así sus performances son bien distintas:

El Citroën C4 VTS y el VW Bora 1.8T, poseen la misma potencia máxima, 180 CV, pero el C4 VTS tiene un motor aspirado de 2 litros y la potencia máxima la desarrolla a 7000 rpm, mientras que el Bora 1.8T tiene un motor 1.8 litros con turbocompresor y entrega la potencia máxima a 5500 rpm. Los pesos son parecidos, 1337 kg para el C4 VTS y 1320 kg para el Bora 1.8T.

Aquí pueden verse las curvas de potencia de ambos vehículos:

![Curvas de potencia del Citroën C4 VTS y del VW Bora 1.8T](images/curvas-c4-bora.png)

La curva azul es la del Bora 1.8T y la roja es la del C4 VTS. Puede verse claramente que, si bien ambos motores entregan la misma potencia máxima, el motor turbocargado del VW entrega casi 25 CV más que el aspirado del Citroën en prácticamente todo el rango de regímenes entre 2000 y 5000 rpm.

Esto se debe a que el motor turbocargado del VW eroga un torque mayor que el del Citroën: unos 24 kgm casi constantes entre 2000 y 5500 rpm, lo cual se traduce en una potencia mayor en todo el régimen, mientras que el motor aspirado del Citroën posee una curva de torque no tan plana que varía entre 17 y 20 kgm.

Simulación hecha con CARTEST 2000.

| Aceleración | VW Bora 1.8T | Citroën C4 VTS |
|---|---|---|
| 0-40 km/h | 2,4 s | 2,8 s |
| 0-60 km/h | 3,6 s | 4,0 s |
| 0-80 km/h | 6,0 s | 6,3 s |
| 0-100 km/h | 8,0 s | 8,3 s |
| 0-120 km/h | 11,6 s | 11,6 s |
| 0-140 km/h | 15,0 s | 14,9 s |
| 0-160 km/h | 20,3 s | 20,2 s |
| 0-180 km/h | 26,5 s | 26,2 s |

| Distancia | VW Bora 1.8T | Citroën C4 VTS |
|---|---|---|
| 0-20 m | 3,0 s a 51,1 km/h | 3,2 s a 46,8 km/h |
| 0-100 m | 7,1 s a 91,0 km/h | 7,3 s a 89,6 km/h |
| 0-200 m | 10,5 s a 113,4 km/h | 10,7 s a 114,0 km/h |
| 0-400 m | 16,0 s a 145,7 km/h | 16,2 s a 146,7 km/h |
| 0-600 m | 20,7 s a 161,3 km/h | 20,8 s a 162,4 km/h |
| 0-800 m | 25,0 s a 175,6 km/h | 25,1 s a 176,6 km/h |
| 0-1000 m | 29,0 s a 186,4 km/h | 29,0 s a 187,4 km/h |

| Recuperación | Cambio | VW Bora 1.8T | Citroën C4 VTS |
|---|---|---|---|
| 10-100 km/h | saliendo en 1.º | 7,3 s | 7,9 s |
| 40-80 km/h | 2.º | 3,6 s | 4,0 s |
| 40-80 km/h | 3.º | 5,5 s | 6,1 s |
| 40-80 km/h | 4.º | 7,6 s | 9,2 s |
| 40-80 km/h | 5.º | 10,8 s | 12,9 s |
| 80-120 km/h | 3.º | 6,0 s | 5,8 s |
| 80-120 km/h | 4.º | 7,7 s | 8,3 s |
| 80-120 km/h | 5.º | 9,8 s | 11,3 s |
| 120-160 km/h | 4.º | 9,6 s | 9,3 s |
| 120-160 km/h | 5.º | 12,6 s | 12,9 s |

Puede verse que, si bien las potencias y los pesos son prácticamente iguales, existe una leve diferencia en los tiempos de aceleración en favor del Bora 1.8T.

Aceleración 0-100 km/h: 8 s (Bora 1.8T) vs 8,3 s (C4 VTS)

Aceleración ¼ milla: 16 s (Bora 1.8T) vs 16,2 s (C4 VTS)

No obstante, esta diferencia en términos de aceleración no es tan grande como podría sugerir la diferencia de las curvas de potencia entre ambos motores, pero las figuras de recuperación sí favorecen al Bora 1.8T en 8 de las 10 pruebas, sobre todo en 4.º y 5.º a baja velocidad. El C4 VTS solo gana en 80-120 km/h en 3.º y en 120-160 km/h en 4.º, donde su motor trabaja a régimen alto.

Esto se debe a que, en los procesos bruscos de aceleración, la mayor parte del tiempo el motor trabaja en una zona angosta de la curva en torno a la potencia máxima.

Pero, cuando el motor se ve forzado a trabajar en un rango más amplio de la curva, como en los procesos de recuperaciones, allí se ven figuras mayormente favorables al Bora 1.8T.

De todo esto, puede concluirse que, si la caja de cambios de un vehículo está correctamente dimensionada, o si tiene muchos cambios, la aceleración no dependerá mucho de la curva de potencia sino del valor máximo de la misma.

Pero los valores de recuperación sí dependerán de la forma de la curva de potencia.

Como vimos antes, las curvas de potencia y de torque de un motor están completamente interrelacionadas. Dada una, la otra queda completamente definida.

Podemos obtener el valor de potencia en función del valor de torque y viceversa con la siguiente fórmula:

$$P_{(kW)} = \frac{T_{(Nm)} \cdot \text{rpm}}{9549{,}3}$$

Donde la potencia está expresada en kW y el torque en Nm que son las unidades del sistema internacional.

Si se desea expresar la potencia en CV y el torque en kgm como es más usual aquí la fórmula será:

$$P_{(CV)} = \frac{T_{(kgm)} \cdot \text{rpm}}{716{,}2}$$

Nótese que el debate "torque vs potencia" carece de sentido realmente pues para cada régimen, la potencia y torque son directamente proporcionales. Un alto torque implica una alta potencia y viceversa.

La confusión surge porque en el antológico debate, las palabras "torque" y "potencia" se usan para referirse a "torque máximo" y "potencia máxima", es decir, a un punto específico en cada una de las curvas.

Y como el "torque máximo" ocurre a un régimen medio mientras que la "potencia máxima" ocurre a un régimen alto, el debate "torque vs potencia" es en realidad un debate entre potencia a régimen medio vs potencia a régimen alto.

Veamos ahora otro ejemplo, comparando 2 vehículos de distinta potencia máxima (potencia a régimen alto) pero cuyas performances son similares porque la potencia a régimen medio (mal llamado "torque") del vehículo de menor potencia máxima es mucho mayor. Y este es el ejemplo ideal que usarían los defensores del "torque".

El Civic Si tiene una potencia de 200 CV a 7800 rpm mientras que el Bora 1.8T tiene una potencia de 180 CV a 5500 rpm, es decir 20 CV menos. Los pesos son muy parecidos, 1330 kg para el Civic y 1320 kg para el Bora.

La relación peso/potencia favorece claramente al Civic por un 10%.

Aquí pueden verse las curvas de potencia de ambos vehículos:

![Curvas de potencia del Honda Civic Si y del VW Bora 1.8T](images/curvas-civic-bora.png)

La curva azul es la potencia del Bora 1.8T y la verde la del Civic Si.

Nuevamente, el mismo efecto que antes. Puede verse que hasta los 6250 rpm, la potencia del Bora 1.8T es mayor y hasta los 5500 rpm es en promedio 30 CV superior.

El Civic Si recién saca ventaja en el rango 6500 a 8000 rpm.

Esto se debe a que el motor turbo del VW eroga un torque mayor que el del Civic, unos 24 kgm casi constantes entre 2000 y 5500 rpm, lo cual se traduce en una potencia alta en todo el régimen, mientras que el motor aspirado del Honda posee una curva de torque no tan plana que varía entre 15 y 20 kgm.

Simulación hecha con CARTEST 2000.

| Aceleración | Honda Civic Si | VW Bora 1.8T |
|---|---|---|
| 0-40 km/h | 2,7 s | 2,4 s |
| 0-60 km/h | 3,9 s | 3,6 s |
| 0-80 km/h | 6,1 s | 6,0 s |
| 0-100 km/h | 8,1 s | 8,0 s |
| 0-120 km/h | 11,2 s | 11,6 s |
| 0-140 km/h | 14,3 s | 15,0 s |
| 0-160 km/h | 19,9 s | 20,3 s |
| 0-180 km/h | 26,5 s | 26,5 s |

| Distancia | Honda Civic Si | VW Bora 1.8T |
|---|---|---|
| 0-20 m | 3,2 s a 47,2 km/h | 3,0 s a 51,1 km/h |
| 0-100 m | 7,2 s a 91,2 km/h | 7,1 s a 91,0 km/h |
| 0-200 m | 10,6 s a 115,7 km/h | 10,5 s a 113,4 km/h |
| 0-400 m | 16,0 s a 147,8 km/h | 16,0 s a 145,7 km/h |
| 0-600 m | 20,7 s a 162,6 km/h | 20,7 s a 161,3 km/h |
| 0-800 m | 24,9 s a 175,7 km/h | 25,0 s a 175,6 km/h |
| 0-1000 m | 28,9 s a 186,0 km/h | 29,0 s a 186,4 km/h |

| Recuperación | Cambio | Honda Civic Si | VW Bora 1.8T |
|---|---|---|---|
| 10-100 km/h | saliendo en 1.º | 7,5 s | 7,3 s |
| 40-80 km/h | 2.º | 3,9 s | 3,6 s |
| 40-80 km/h | 3.º | 5,7 s | 5,5 s |
| 40-80 km/h | 4.º | 8,6 s | 7,6 s |
| 40-80 km/h | 5.º | 12,1 s | 10,8 s |
| 80-120 km/h | 3.º | 5,6 s | 6,0 s |
| 80-120 km/h | 4.º | 8,7 s | 7,7 s |
| 80-120 km/h | 5.º | 12,3 s | 9,8 s |
| 120-160 km/h | 4.º | 10,2 s | 9,6 s |
| 120-160 km/h | 5.º | 15,7 s | 12,6 s |

Aceleración 0-100 km/h: 8 s (Bora 1.8T) vs 8,1 s (Civic Si)

Aceleración ¼ milla: 16 s (Bora 1.8T) vs 16 s (Civic Si)

La performance de estos 2 vehículos es virtualmente idéntica en términos de aceleración, aun cuando el Civic posee 20 CV más de potencia máxima.

Nuevamente, las figuras de recuperación favorecen al motor turbocargado por las razones mencionadas anteriormente, salvo en 80-120 km/h en 3.º, donde gana el Civic Si.

Como conclusión es cierto que un vehículo de más "torque" (más potencia a regímenes medios) puede compensar una potencia máxima menor, pero esto, como vimos, es porque por alguna razón la caja de cambios del Civic Si no ha logrado sacar ventaja de esos 20 CV extras. Por otro lado, volvemos a enfatizar que el "torque" del Bora 1.8T se traduce en una curva de potencia más ancha que le saca en promedio 30 CV en casi todo el rango de régimen.

Hemos visto que la caja de cambios tiene un desempeño fundamental en los procesos de aceleración, pudiendo lograr que estos solo dependan de la potencia máxima y no de la curva de potencia. Por eso analizaremos ahora cuál es la mejor estrategia a la hora de pasar los cambios.

## 5. Cuándo pasar los cambios

Como vimos, para un determinado cambio, la aceleración será función del torque del motor. Imaginemos que estamos en un proceso de aceleración de ¼ milla. Arrancamos y vamos acelerando en primera. Podemos sentir la fuerza que nos pega al respaldo del asiento como va creciendo a medida que el torque del motor va creciendo. Cuando pasamos el punto de máximo torque, sentimos la fuerza máxima y por ende la máxima aceleración. Entonces comenzamos a sentir como el torque del motor disminuye, aun cuando aún no hemos alcanzado la potencia máxima ni el régimen máximo del motor. Entonces, nos sentimos tentados de pasar el cambio. Sin embargo, si lo hacemos, el torque en las ruedas caerá más que si no lo hacemos pues el segundo cambio posee una relación de caja menor.

**Por lo tanto, el procedimiento óptimo es estirar el cambio actual mientras el torque en las ruedas siga siendo mayor que el que tendríamos en el cambio siguiente, aun cuando el torque del motor vaya disminuyendo.**

¿Hasta dónde hay que estirarlo? Como a una misma velocidad el torque en las ruedas es proporcional a la potencia, conviene pasar el cambio cuando la potencia que entrega el motor en el cambio actual cae por debajo de la que entregaría en el cambio siguiente. Eso siempre ocurre después del régimen de potencia máxima.

- En los cambios bajos, donde las vueltas caen mucho al pasar de uno a otro, lo óptimo suele ser llegar hasta la línea roja.
- En los cambios altos, que están más juntos, puede convenir pasar un poco antes. Por ejemplo, la potencia del Bora 1.8T cae de 180 CV a 5500 rpm a unos 157 CV a 6500 rpm. Si al pasar el cambio a 6500 rpm el motor baja a unas 5000 rpm, allí entrega unos 166 CV, es decir, más que antes de pasarlo. En ese caso conviene hacerlo un poco antes, cerca de las 6300 rpm.

## 6. Velocidad máxima alcanzable

Cuando un vehículo se mueve por una superficie no inclinada, el motor debe contrarrestar 2 fuerzas: la fuerza de resistencia del aire y la fuerza de resistencia al rodamiento. Por esta razón, la velocidad máxima que podrá desarrollar dependerá de la potencia disponible en la rueda y del valor de estas 2 fuerzas de resistencia.

El aire es un fluido que ofrece una resistencia a los cuerpos que se mueven a través de él. En el espacio exterior, donde no hay aire, una nave puede seguir acelerando mientras tenga combustible, aunque nunca podrá alcanzar la velocidad de la luz (un auto no podría hacerlo, porque sus ruedas no tendrían contra qué empujar). En presencia de aire, contrarrestar esta fuerza de rozamiento con el aire (Fd) consume potencia.

Esta fuerza es función del área frontal (Af) del vehículo, del coeficiente de drag (Cd), de la densidad del aire (d) y del cuadrado de la velocidad (V²).

El área frontal es el área que presenta nuestro vehículo visto de frente. Para la mayoría de los autos normales de calle, es de aproximadamente 2 m².

El Cd es una medida que nos da una idea de qué tan "resbaloso" al aire es la forma de nuestro vehículo. Cuanto más "resbaloso" menos oposición le pone el aire a nuestro vehículo. El Cd de la mayoría de los vehículos modernos varía entre 0,28 y 0,35, siendo 0,33 una buena aproximación.

La densidad del aire (d) a temperatura y presión normales (0 ºC y 1 atm) es de aproximadamente 1,293 kg/m³.

La fuerza de resistencia del aire (Fd) se calcula así:

$$F_{d} = \frac{1}{2} \cdot d \cdot A_{f} \cdot C_{d} \cdot V^{2}$$

La potencia para contrarrestar esta fuerza (Pd) será:

$$P_{d} = F_{d} \cdot V$$

Reemplazando Fd, obtenemos:

$$P_{d} = \frac{1}{2} \cdot d \cdot A_{f} \cdot C_{d} \cdot V^{3}$$

Acá vemos que la potencia para contrarrestar la resistencia del aire aumenta con el cubo de la velocidad. ¡Por eso es tan caro ir rápido!

La otra fuerza, llamada "fuerza de resistencia al rodamiento" depende del coeficiente de resistencia al rodamiento de las ruedas (Crr) y del peso del vehículo. El Crr típicamente varía entre 0,01 y 0,015, siendo 0,013 una buena aproximación.

La fuerza de resistencia al rodamiento es:

$$F_{rr} = C_{rr} \cdot \text{Peso}$$

La potencia para contrarrestar esta fuerza (Prr) será:

$$P_{rr} = F_{rr} \cdot V$$

Reemplazando Frr, obtenemos:

$$P_{rr} = C_{rr} \cdot \text{Peso} \cdot V$$

Por lo tanto, la fórmula completa que incluye ambos efectos es:

$$P = \frac{1}{2} \cdot d \cdot A_{f} \cdot C_{d} \cdot V^{3} + C_{rr} \cdot \text{Peso} \cdot V$$

Esta será la potencia necesaria en la rueda de nuestros vehículos para contrarrestar ambas fuerzas de resistencia.

Ahora veamos cuánta potencia necesitamos en la rueda de nuestro vehículo para llegar a 100 km/h, 150 km/h, 200 km/h y 250 km/h para un auto típico de área frontal = 2 m², Cd = 0,33 y un peso de 1300 kg (12749 N)

Reemplazando todos los valores:

Para 100 km/h (27,78 m/s):

$$\begin{aligned} P_{\text{rueda}} &= \frac{1}{2} \cdot 1{,}293 \cdot 2 \cdot 0{,}33 \cdot 27{,}78^{3} + 0{,}013 \cdot 12749 \cdot 27{,}78 \\ &= 13749\ \text{W} = 19\ \text{CV}\ (12{,}4 + 6{,}3) \end{aligned}$$

Para 150 km/h (41,67 m/s):

$$\begin{aligned} P_{\text{rueda}} &= \frac{1}{2} \cdot 1{,}293 \cdot 2 \cdot 0{,}33 \cdot 41{,}67^{3} + 0{,}013 \cdot 12749 \cdot 41{,}67 \\ &= 37772\ \text{W} = 51\ \text{CV}\ (42{,}0 + 9{,}4) \end{aligned}$$

Para 200 km/h (55,55 m/s):

$$\begin{aligned} P_{\text{rueda}} &= \frac{1}{2} \cdot 1{,}293 \cdot 2 \cdot 0{,}33 \cdot 55{,}55^{3} + 0{,}013 \cdot 12749 \cdot 55{,}55 \\ &= 82371\ \text{W} = 112\ \text{CV}\ (99{,}5 + 12{,}5) \end{aligned}$$

Para 250 km/h (69,44 m/s):

$$\begin{aligned} P_{\text{rueda}} &= \frac{1}{2} \cdot 1{,}293 \cdot 2 \cdot 0{,}33 \cdot 69{,}44^{3} + 0{,}013 \cdot 12749 \cdot 69{,}44 \\ &= 154407\ \text{W} = 210\ \text{CV}\ (194{,}3 + 15{,}7) \end{aligned}$$

Esta es la potencia necesaria en la rueda para poder vencer la resistencia del aire y la resistencia al rodamiento.

Considerando una pérdida en la transmisión típica del 15% para vehículos FWD, la potencia del motor necesaria será:

- Para 100 km/h: P motor = 22 CV
- Para 150 km/h: P motor = 60 CV
- Para 200 km/h: P motor = 132 CV
- Para 250 km/h: P motor = 247 CV

Si bien estos números corresponden específicamente a un vehículo de 2 m² de área frontal, Cd de 0,33 y un peso de 1300 kg, nos dan una buena idea de la potencia necesaria en función de la velocidad. Y podemos sacar algunas conclusiones interesantes:

Para superar los 200 km/h, un vehículo necesita algo más de 130 CV pero cualquier vehículo de más de 60 CV debería superar los 150 km/h. Esta es la razón por la que la inmensa mayoría de los autos que andan en nuestras calles superan cómodamente los 150 km/h pero pocos superan los 200 km/h.

Ahora bien, si queremos saber cuál es la velocidad máxima de un determinado vehículo hay que despejar V de la siguiente ecuación cúbica:

$$P_{\text{rueda}} = \frac{1}{2} \cdot d \cdot A_{f} \cdot C_{d} \cdot V^{3} + C_{rr} \cdot \text{Peso} \cdot V$$

Ej: Mi Bora 1.8T chipeado entregó una potencia al motor de 220 CV. Por lo tanto, la potencia a la rueda es de alrededor de 185 CV (136 kW). El Cd del Bora es de 0,31, su área frontal es de 2,11 m² y su peso de 1320 kg + 75 kg del conductor (13680 N)

Reemplazando valores:

$$136000 = \frac{1}{2} \cdot 1{,}293 \cdot 2{,}11 \cdot 0{,}31 \cdot V^{3} + 0{,}013 \cdot 13680 \cdot V$$

Despejando V de esta ecuación:

$$V = 66{,}47\ \text{m/s} = 239\ \text{km/h}$$

Ahora bien, despejar V de la ecuación de arriba no es tarea sencilla, si no se dispone de herramientas apropiadas de cálculo. Por otro lado, para velocidades máximas superiores a unos 180 km/h, el término de resistencia al rodamiento puede despreciarse (ya que es lineal con la velocidad) en comparación con el término de resistencia de rozamiento del aire (que es cúbico con la velocidad) cometiendo un error inferior al 5% en la velocidad. A velocidades más bajas el error crece: a 150 km/h es de alrededor del 7%.

| Velocidad (km/h) | Potencia por el aire (CV) | Potencia por rodamiento (CV) |
|---|---|---|
| 100 | 12 | 6 |
| 150 | 42 | 9 |
| 200 | 99 | 13 |
| 250 | 194 | 16 |

Simplificando el cálculo considerablemente a la siguiente ecuación:

$$V = \sqrt[3]{\frac{2 \cdot P_{\text{rueda}}}{A_{f} \cdot C_{d} \cdot d}}$$

Y esta es la fórmula que se usa normalmente.

Para el caso del ejemplo anterior sería:

$$V = \sqrt[3]{\frac{2 \cdot 136000}{2{,}11 \cdot 0{,}31 \cdot 1{,}293}} = 68{,}5\ \text{m/s} = 246{,}6\ \text{km/h} \quad (\text{error: } 3\,\%)$$

Por supuesto, esta fórmula no tiene en cuenta otras limitaciones como por ejemplo la caja de velocidades. Sin embargo, si la caja de velocidades está correctamente diseñada (y en general siempre lo está) la fórmula utilizada dará un resultado muy próximo a la realidad.

La siguiente tabla nos proporciona una referencia rápida de las velocidades alcanzables para distintas potencias de motor y para distintos tipos de tracción:

Valores para un Cd de 0,32 y un área frontal de 2,2 m². Entre paréntesis, la pérdida de potencia en la transmisión.

| Potencia a la rueda (CV) | Velocidad máxima (km/h) | Motor, tracción delantera (CV) | Motor, tracción trasera (CV) | Motor, tracción 4x4 (CV) |
|---|---|---|---|---|
| 70 | 174 | 89 (21%) | 91 (23%) | 95 (27%) |
| 75 | 178 | 94 (21%) | 97 (22%) | 101 (26%) |
| 80 | 182 | 100 (20%) | 102 (22%) | 107 (25%) |
| 85 | 186 | 106 (19%) | 108 (21%) | 113 (25%) |
| 90 | 189 | 111 (19%) | 114 (21%) | 119 (24%) |
| 95 | 193 | 117 (19%) | 119 (20%) | 125 (24%) |
| 100 | 196 | 122 (18%) | 125 (20%) | 131 (24%) |
| 105 | 199 | 128 (18%) | 131 (20%) | 137 (23%) |
| 110 | 202 | 133 (18%) | 136 (19%) | 143 (23%) |
| 115 | 205 | 139 (17%) | 142 (19%) | 149 (23%) |
| 120 | 208 | 144 (17%) | 148 (19%) | 155 (22%) |
| 125 | 211 | 150 (17%) | 153 (19%) | 161 (22%) |
| 130 | 214 | 156 (16%) | 159 (18%) | 167 (22%) |
| 135 | 217 | 161 (16%) | 165 (18%) | 173 (22%) |
| 140 | 219 | 167 (16%) | 170 (18%) | 179 (22%) |
| 145 | 222 | 172 (16%) | 176 (18%) | 185 (21%) |
| 150 | 224 | 178 (16%) | 182 (18%) | 190 (21%) |
| 155 | 227 | 183 (15%) | 188 (17%) | 196 (21%) |
| 160 | 229 | 189 (15%) | 193 (17%) | 202 (21%) |
| 165 | 232 | 194 (15%) | 199 (17%) | 208 (21%) |
| 170 | 234 | 200 (15%) | 205 (17%) | 214 (21%) |
| 175 | 236 | 206 (15%) | 210 (17%) | 220 (21%) |
| 180 | 238 | 211 (15%) | 216 (17%) | 226 (20%) |
| 185 | 241 | 217 (15%) | 222 (17%) | 232 (20%) |
| 190 | 243 | 222 (15%) | 227 (16%) | 238 (20%) |
| 195 | 245 | 228 (14%) | 233 (16%) | 244 (20%) |
| 200 | 247 | 233 (14%) | 239 (16%) | 250 (20%) |
| 205 | 249 | 239 (14%) | 244 (16%) | 256 (20%) |
| 210 | 251 | 244 (14%) | 250 (16%) | 262 (20%) |
| 215 | 253 | 250 (14%) | 256 (16%) | 268 (20%) |
| 220 | 255 | 256 (14%) | 261 (16%) | 274 (20%) |
| 225 | 257 | 261 (14%) | 267 (16%) | 280 (20%) |
| 230 | 259 | 267 (14%) | 273 (16%) | 286 (20%) |
| 235 | 261 | 272 (14%) | 278 (16%) | 292 (19%) |
| 240 | 262 | 278 (14%) | 284 (16%) | 298 (19%) |
| 245 | 264 | 283 (14%) | 290 (15%) | 304 (19%) |
| 250 | 266 | 289 (13%) | 295 (15%) | 310 (19%) |
| 255 | 268 | 294 (13%) | 301 (15%) | 315 (19%) |
| 260 | 270 | 300 (13%) | 307 (15%) | 321 (19%) |
| 265 | 271 | 306 (13%) | 313 (15%) | 327 (19%) |
| 270 | 273 | 311 (13%) | 318 (15%) | 333 (19%) |
| 275 | 275 | 317 (13%) | 324 (15%) | 339 (19%) |
| 280 | 276 | 322 (13%) | 330 (15%) | 345 (19%) |
| 285 | 278 | 328 (13%) | 335 (15%) | 351 (19%) |
| 290 | 280 | 333 (13%) | 341 (15%) | 357 (19%) |
| 295 | 281 | 339 (13%) | 347 (15%) | 363 (19%) |
| 300 | 283 | 344 (13%) | 352 (15%) | 369 (19%) |
| 305 | 284 | 350 (13%) | 358 (15%) | 375 (19%) |
| 310 | 286 | 356 (13%) | 364 (15%) | 381 (19%) |
| 315 | 287 | 361 (13%) | 369 (15%) | 387 (19%) |
| 320 | 289 | 367 (13%) | 375 (15%) | 393 (19%) |
| 325 | 290 | 372 (13%) | 381 (15%) | 399 (19%) |
| 330 | 292 | 378 (13%) | 386 (15%) | 405 (18%) |
| 332 | 292 | 380 (13%) | 389 (15%) | 407 (18%) |
| 340 | 295 | 389 (13%) | 398 (15%) | 417 (18%) |
| 345 | 296 | 394 (13%) | 403 (14%) | 423 (18%) |
| 350 | 298 | 400 (13%) | 409 (14%) | 429 (18%) |

**La velocidad máxima es función directa de la raíz cúbica de la potencia y función inversa de la raíz cúbica de la aerodinámica del vehículo (su área frontal y su Cd). El peso del vehículo que afectaba negativamente a la aceleración prácticamente no afecta a la velocidad final.**

Es decir, que si uno quiere aumentar la velocidad final de un vehículo deberá:

- Incrementar cúbicamente la potencia. Por eso no es extraño tener super deportivos que superan los 1000 CV hoy en día.
- Disminuir cúbicamente la aerodinámica, disminuyendo el área frontal, por ejemplo, como ocurre en una moto, que hoy en día pueden alcanzar los 300 km/h con menos de 200 CV, mientras que un auto necesitaría más del doble. Usando la fórmula, podemos estimar la velocidad máxima de la Suzuki GSX 1300 R Hayabusa:

Potencia: 197 CV al motor, 176 CV (129,5 kW) a la rueda. Área frontal: 0,87 m², Cd: 0,4

$$V = \sqrt[3]{\frac{2 \cdot 129500}{0{,}87 \cdot 0{,}4 \cdot 1{,}293}} = 83{,}2\ \text{m/s} = 299\ \text{km/h}$$
