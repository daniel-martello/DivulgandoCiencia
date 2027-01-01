---
aliases:
  - "/algoritmo-de-shor-o-como-las-computadoras-cuanticas-pueden-romper-la-base-de-la-criptografia-actual/"
title: "Algoritmo de Shor: cómo las computadoras cuánticas pueden romper los cimientos de la criptografía actual"
date: 2021-06-23
lastmod: 2027-01-01
categories:
  - "computacion-cuantica"
  - "criptografia-y-seguridad"
  - "mecanica-cuantica"
  - "matematicas"
coverImage: "Sin-titulo.png"
---

La confidencialidad de la información que enviamos por internet se basa en la criptografía asimétrica, que permite compartir una de las llaves de manera pública. Los algoritmos asimétricos (como Diffie-Hellman, RSA o ElGamal) basan su funcionamiento en 2 problemas matemáticos de difícil resolución: factorizar números enormes o calcular logaritmos discretos con ellos.

Probar por fuerza bruta todas las posibilidades no va a funcionar para números tan grandes como los que se usan en RSA (2048, 3072 o 4096 bits). Existen algoritmos clásicos mucho mejores que la fuerza bruta, como la criba general del cuerpo de números, pero desafortunadamente (o afortunadamente, dependiendo de cómo se lo mire), ninguno de los conocidos es lo bastante eficiente: con números de ese tamaño, hasta la supercomputadora más potente tardaría millones de años. Al menos si es una computadora clásica.

Las computadoras cuánticas fueron concebidas a principios de la década de 1980 por pioneros como Paul Benioff, Yuri Manin, Richard Feynman y David Deutsch. Desde entonces, se han ganado la fama de poder hacer procesamiento paralelo masivo, usando la superposición cuántica. A pesar de los muchos artículos de revistas populares, **intentar todo en paralelo no es exactamente lo que una computadora cuántica puede hacer.**

**En cierto sentido, una computadora cuántica puede, a través de la superposición cuántica, probar todas las “alternativas posibles” (los posibles divisores, en el caso de la factorización), pero para obtener un resultado concreto hay que realizar una medición y destruir la superposición, obteniendo un elemento al azar que, casi con seguridad, no será el correcto.**

Para poder crear un algoritmo cuántico rápido que nos ayude a factorizar (descomponer en factores primos) o calcular el logaritmo discreto de números enormes, necesitamos encontrar alguna característica especial de estos problemas.

Afortunadamente (o desafortunadamente, nuevamente, dependiendo de cómo se lo mire), ambos problemas comparten una misma característica: la periodicidad. Analizaremos el problema de la factorización porque es más fácil de visualizar, pero la idea también aplica al problema del logaritmo discreto.

La propiedad que explotaremos es la posibilidad de reducir el problema de la factorización a otro problema distinto, llamado búsqueda de períodos.

Veamos la secuencia de potencias de 2 (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024...) mod 15 (es decir, el resto que queda cuando se divide cada potencia de 2 por 15), mod 17 y mod 21. Como puede verse, las potencias de 2 mod 15 nos dan una secuencia periódica con período 4, las potencias de 2 mod 17 una con período 8 y las potencias de 2 mod 21 una con período 6. Cada vez que aparece un 1 (en negrita), la secuencia vuelve a empezar:

| \(n\) | \(2^n\) | \(2^n \bmod 15\) | \(2^n \bmod 17\) | \(2^n \bmod 21\) |
|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 2 | 2 |
| 2 | 4 | 4 | 4 | 4 |
| 3 | 8 | 8 | 8 | 8 |
| 4 | 16 | **1** | 16 | 16 |
| 5 | 32 | 2 | 15 | 11 |
| 6 | 64 | 4 | 13 | **1** |
| 7 | 128 | 8 | 9 | 2 |
| 8 | 256 | **1** | **1** | 4 |
| 9 | 512 | 2 | 2 | 8 |
| 10 | 1024 | 4 | 4 | 16 |
| 11 | 2048 | 8 | 8 | 11 |
| 12 | 4096 | **1** | 16 | **1** |
| 13 | 8192 | 2 | 15 | 2 |
| 14 | 16384 | 4 | 13 | 4 |
| 15 | 32768 | 8 | 9 | 8 |
| 16 | 65536 | **1** | **1** | 16 |
| | **Período** | **4** | **8** | **6** |

Ahora bien, ¿existe alguna regla general a partir de la cual podamos predecir el período? Hay un patrón descubierto por Euler en la década de 1760.

Sea \(N\) el producto de dos números primos distintos, \(p\) y \(q\), y consideremos la secuencia:

$$g \bmod N,\quad g^2 \bmod N,\quad g^3 \bmod N,\quad g^4 \bmod N,\ \dots$$

Si \(g\) no es divisible por \(p\) ni por \(q\), la secuencia se repite con un período que siempre divide a \((p-1)(q-1)\). Por ejemplo, para \(15 = 3 \cdot 5\) ese producto es \(2 \cdot 4 = 8\), y el período que vimos, 4, divide a 8. El problema es que para usar esta regla hay que conocer \(p\) y \(q\), que es justamente lo que buscamos. Pero nos asegura algo muy útil: siempre existirá un \(r\) tal que:

$$g^r = k \cdot N + 1$$

Esto significa que existe un exponente \(r\) (el período) para el cual \(g^r\) es un múltiplo de \(N\) más 1. Si conocemos ese \(r\), podemos reordenar la igualdad:

$$g^r - 1 = k \cdot N \quad\Rightarrow\quad \left(g^{r/2} + 1\right) \cdot \left(g^{r/2} - 1\right) = k \cdot N$$

Siempre que \(r\) sea par, porque si no, \(r/2\) no es un número entero.

Como \(N = p \cdot q\), los factores \(p\) y \(q\) tienen que estar repartidos entre esos dos paréntesis. Si a cada uno le toca uno de los factores, tenemos (o al revés, con \(p\) y \(q\) intercambiados):

$$\begin{aligned} g^{r/2} + 1 &= k_1 \cdot p \\ g^{r/2} - 1 &= k_2 \cdot q \end{aligned}$$

O sea que \(g^{r/2} + 1\) comparte el factor \(p\) con \(N\), y \(g^{r/2} - 1\) comparte el factor \(q\) con \(N\).

Hay dos casos en los que esto no funciona: cuando \(r\) es impar, o cuando \(p\) y \(q\) caen los dos juntos en \(g^{r/2} + 1\) (que entonces es múltiplo de \(N\) y no nos dice nada). En esos casos hay que elegir otro \(g\) y buscar un nuevo \(r\). Por suerte, eligiendo \(g\) al azar, al menos la mitad de las veces sale bien, así que alcanza con unos pocos intentos.

¿Cómo encontramos el factor común entre \(g^{r/2} + 1\) y \(N\), y entre \(g^{r/2} - 1\) y \(N\)? Utilizamos el algoritmo de Euclides. Veámoslo con un ejemplo simple.

Digamos que \(N = 77\), que es el producto de 2 primos, \(p = 11\) y \(q = 7\).

Elijamos un número \(g\) menor que \(N\) y que no comparta factores con él, digamos 8, y busquemos el \(r\) tal que:

$$8^r \bmod 77 = 1$$

| \(r\) | \(8^r\) | \(8^r \bmod 77\) |
|---:|---:|---:|
| 1 | 8 | 8 |
| 2 | 64 | 64 |
| 3 | 512 | 50 |
| 4 | 4096 | 15 |
| 5 | 32768 | 43 |
| 6 | 262144 | 36 |
| 7 | 2097152 | 57 |
| 8 | 16777216 | 71 |
| 9 | 134217728 | 29 |
| **10** | **1073741824** | **1** |
| 11 | 8589934592 | 8 |
| 12 | 68719476736 | 64 |

Y así obtenemos \(r = 10\), que es par. Reemplacemos \(g\) por 8 y \(r\) por 10:

$$\begin{aligned} g^{r/2} + 1 &= 8^5 + 1 = 32769 \\ g^{r/2} - 1 &= 8^5 - 1 = 32767 \end{aligned}$$

Cada uno de estos 2 números comparte un divisor con \(N = 77\), y esos divisores serán \(p\) y \(q\) (recordemos que son 11 y 7). En un ejemplo de criptografía real no sabremos qué números son, porque serán números increíblemente grandes, de cientos de dígitos.

Calculemos el máximo común divisor (MCD) usando el algoritmo de Euclides, que consiste en dividir, quedarse con el resto y repetir hasta que el resto sea 0. El último divisor es el MCD:

$$\begin{aligned} 32769 \bmod 77 &= 44 \\ 77 \bmod 44 &= 33 \\ 44 \bmod 33 &= 11 \\ 33 \bmod \mathbf{11} &= 0 \end{aligned}$$

Así, 32769 y 77 comparten el divisor común 11, que resulta ser \(p\). Hacemos lo mismo con el otro número:

$$\begin{aligned} 32767 \bmod 77 &= 42 \\ 77 \bmod 42 &= 35 \\ 42 \bmod 35 &= 7 \\ 35 \bmod \mathbf{7} &= 0 \end{aligned}$$

Y 32767 y 77 comparten el divisor común 7, que resulta ser \(q\).

En resumen:

1. Elegir un número \(g < N\) que no comparta ningún factor con \(N\).
2. Encontrar el menor \(r\) tal que \(g^r = k \cdot N + 1\).
3. Si \(r\) es par, calcular \(g^{r/2} + 1\) y \(g^{r/2} - 1\). Si \(r\) es impar, o si \(g^{r/2} + 1\) es múltiplo de \(N\), volver al paso 1.
4. Utilizar el algoritmo de Euclides para hallar el máximo común divisor de cada uno de esos números con \(N\).

Ahora bien, aunque la secuencia:

$$g \bmod N,\quad g^2 \bmod N,\quad g^3 \bmod N,\quad g^4 \bmod N,\ \dots$$

eventualmente comenzará a repetirse, el número de pasos antes de que se repita podría ser casi tan grande como el propio \(N\), ¡y \(N\) en RSA tiene más de 600 dígitos! Esta es la razón por la que encontrar el período no parece conducir a un algoritmo de factorización clásico rápido.

Repasemos: hemos logrado transformar el problema de la factorización en otro problema, el de encontrar un período de repetición (con el logaritmo discreto se puede hacer algo parecido). Pero, para una computadora clásica, este problema es tan difícil como el anterior.

¡Y es aquí donde las computadoras cuánticas entran en escena! Ellas pueden encontrar ese período de manera eficiente. ¿Cómo es esto posible?

En principio, una computadora cuántica podría crear una enorme superposición cuántica de todos los números de nuestra secuencia:

$$g \bmod N,\quad g^2 \bmod N,\quad g^3 \bmod N,\quad g^4 \bmod N,\ \dots$$

Y hay una operación cuántica que puede realizarse sobre esa superposición para revelar el período.

**El punto clave es que ya no estamos tratando de encontrar una aguja en un pajar exponencialmente grande, algo que sabemos que es difícil incluso para una computadora cuántica. En cambio, ahora estamos tratando de encontrar el período de una secuencia, que es una propiedad global de todos los números de la secuencia en conjunto. Y eso es una gran diferencia.**

Aun si pensamos en la computación cuántica en términos de “computación en universos paralelos”, como sostienen algunos expertos (por ejemplo, David Deutsch, uno de los padres de la computación cuántica), no existe una forma factible de detectar un único universo que es diferente de todos los demás, el que tiene el término correcto. Sin embargo, lo que se puede esperar detectar es una propiedad conjunta de todos los universos paralelos, una propiedad que solo puede revelarse mediante un cálculo al que contribuyan todos los universos.

Para resolver este problema con una computadora cuántica, primero debemos crear una superposición cuántica de muchísimos exponentes. Para no confundirlos con el período \(r\), llamemos \(x\) a esos exponentes: van desde 0 hasta un número mayor que \(N\) (en la práctica, del orden de \(N^2\)). El problema es que, dado un \(x\), ¿cómo calculamos rápidamente \(g^x \bmod N\)?

Si \(x\) fuera, digamos, 100 cuatrillones, ¿tendríamos que multiplicar \(g\) por sí mismo 100 cuatrillones de veces? Seguramente esto no sería rápido.

Afortunadamente, esto no es necesario. Lo que podemos hacer en su lugar es lo que se llama elevar al cuadrado repetidamente. Quedará más claro con un ejemplo. Supongamos \(N = 17\), \(g = 3\) y \(x = 14\). Entonces, el primer paso es representar \(x\) como una suma de potencias de 2:

$$x = 14 = 2^3 + 2^2 + 2^1$$

Entonces:

$$3^{14} \bmod 17 = \left(3^8 \cdot 3^4 \cdot 3^2\right) \bmod 17 = \left[\left((3^2)^2\right)^2 \cdot (3^2)^2 \cdot 3^2\right] \bmod 17$$

Nótese que podemos hacer todas las multiplicaciones mod \(N\), evitando así que los números crezcan sin control en los pasos intermedios. En este caso no parece tan impresionante, porque el exponente no es tan grande como en las implementaciones de criptografía. Cada paso es el cuadrado del anterior:

$$\begin{aligned} 3^2 \bmod 17 &= 9 \\ 3^4 \bmod 17 &= 9^2 \bmod 17 = 81 \bmod 17 = 13 \\ 3^8 \bmod 17 &= 13^2 \bmod 17 = 169 \bmod 17 = 16 \end{aligned}$$

Y esto produce el resultado:

$$3^{14} \bmod 17 = (16 \cdot 13 \cdot 9) \bmod 17 = 1872 \bmod 17 = 2$$

Bien, entonces podemos crear una superposición cuántica sobre todos los pares de números enteros de la forma:

$$\left(x,\ g^x \bmod N\right)$$

¿Cómo hacemos esto?

No vamos a entrar en detalles demasiado técnicos sobre mecánica cuántica aquí. Solo aceptemos que un qbit es un sistema físico con dos estados posibles (por ejemplo, una propiedad específica de un electrón) que puede estar en una superposición de ambos. Entonces, a diferencia de un bit clásico, que solo puede valer 0 o 1, un qbit puede estar en una superposición arbitraria de los dos valores, esto es:

![Un qbit en superposición de 0 y 1](images/image-23.png)

$$\alpha \cdot |0\rangle + \beta \cdot |1\rangle \quad \text{donde} \quad |\alpha|^2 + |\beta|^2 = 1$$

En particular, podemos hacer que esa superposición sea 50% - 50%, haciendo:

$$\alpha = \beta = \frac{1}{\sqrt{2}}$$

Con 2 qbits en esa situación tenemos los 4 valores posibles a la vez:

![Dos qbits, cada uno en superposición de 0 y 1](images/dos-qbits.png)

$$\frac{1}{\sqrt{4}} \cdot |00\rangle + \frac{1}{\sqrt{4}} \cdot |01\rangle + \frac{1}{\sqrt{4}} \cdot |10\rangle + \frac{1}{\sqrt{4}} \cdot |11\rangle$$

Entonces, con 2 qbits podemos hacer un cálculo sobre 4 valores simultáneamente:

$$\frac{1}{\sqrt{4}} \cdot |x_1\rangle + \frac{1}{\sqrt{4}} \cdot |x_2\rangle + \frac{1}{\sqrt{4}} \cdot |x_3\rangle + \frac{1}{\sqrt{4}} \cdot |x_4\rangle$$

En general, \(n\) qbits pueden estar en una superposición de \(2^n\) valores, o sea que con 3 qbits podemos hacer 8 cálculos simultáneos. Con 20 qbits, 1 millón de cálculos simultáneos, y con 300 qbits ¡más cálculos simultáneos que átomos hay en el universo observable! Ese es el poder de la exponenciación.

El problema es que todos estos cálculos existen en una superposición. No podemos observarlos todos al mismo tiempo. Cuando intentemos observar esta superposición estaremos haciendo una medición y, al hacerlo, la superposición se destruye y solo veremos 1 al azar. El resto de los cálculos se perderá. Por ejemplo, con 3 qbits:

$$\frac{1}{\sqrt{8}} \left( |x_1\rangle + |x_2\rangle + |x_3\rangle + |x_4\rangle + |x_5\rangle + |x_6\rangle + |x_7\rangle + |x_8\rangle \right)$$

$$\Big\downarrow \ \text{medición}$$

$$\textcolor{gray}{\cancel{|x_1\rangle}} \quad \textcolor{gray}{\cancel{|x_2\rangle}} \quad \textcolor{gray}{\cancel{|x_3\rangle}} \quad \textcolor{red}{|x_4\rangle} \quad \textcolor{gray}{\cancel{|x_5\rangle}} \quad \textcolor{gray}{\cancel{|x_6\rangle}} \quad \textcolor{gray}{\cancel{|x_7\rangle}} \quad \textcolor{gray}{\cancel{|x_8\rangle}}$$

**La clave de la computación cuántica es encontrar un algoritmo que haga mucho más probable que, al medir, aparezca un resultado útil**, y eso no es fácil.

A la fecha, solo hemos encontrado algoritmos así para algunos problemas. La factorización en números primos es uno de ellos: el algoritmo de Shor, propuesto por Peter Shor en 1994.

Volviendo al tema, dada una superposición de todos los elementos de una secuencia periódica, ¿cómo extraemos el período de la secuencia? Para obtener el período, el algoritmo de Shor utiliza algo llamado transformada cuántica de Fourier (QFT, por sus siglas en inglés). Igual que la transformada de Fourier clásica, que descompone una onda complicada en las ondas simples que la forman, permite descubrir qué ritmos se repiten:

![Una onda complicada descompuesta en ondas simples](images/image-30.png)

En RSA-4096 se multiplican 2 números primos (\(p\) y \(q\)) de 2048 bits, dando un \(N\) de 4096 bits, o sea, del orden de \(10^{1233}\). Como los exponentes llegan hasta \(N^2\), esto implicará poner en superposición unos \(10^{2466}\) términos (para eso alcanza con el doble de qbits que bits tiene \(N\): 8192).

Para cada exponente \(x\) se calcula:

$$g^x \bmod N$$

y el resultado se guarda en otro grupo de qbits, de modo que cada exponente queda ligado a su resultado (dejamos de lado el factor que va adelante de la suma):

$$|0\rangle\,|g^0 \bmod N\rangle + |1\rangle\,|g^1 \bmod N\rangle + |2\rangle\,|g^2 \bmod N\rangle + \cdots$$

Como vimos, los resultados se repiten en ciclos de período \(r\). Entonces, los exponentes que comparten un mismo resultado están separados siempre por la misma distancia, \(r\):

$$|i\rangle \xrightarrow{\,+r\,} |i + r\rangle \xrightarrow{\,+r\,} |i + 2r\rangle \xrightarrow{\,+r\,} |i + 3r\rangle \xrightarrow{\,+r\,} \cdots$$

La transformada cuántica de Fourier nos permite encontrar esa periodicidad. Lo que hace es que las alternativas que no corresponden al período se cancelen entre sí y las que sí corresponden se refuercen. Al medir, obtenemos un número muy cercano a un múltiplo de \(1/r\) y, a partir de él, con un cálculo clásico sencillo (y a veces repitiendo el proceso algunas veces), hallamos \(r\).

Encontrado \(r\), podremos calcular:

$$g^{r/2} + 1 \qquad \text{y} \qquad g^{r/2} - 1$$

Y luego, con el algoritmo de Euclides, encontrar \(p\) y \(q\).

En resumen, para romper RSA (y cualquier algoritmo que use el problema de la factorización) solo se necesita encontrar los factores primos de un número enormemente grande. Para ello hay un método que explota una propiedad específica de la factorización y nos permite traducir el problema en otro. Ese otro problema sigue siendo intratable para una computadora clásica: con los mejores algoritmos conocidos, el tiempo de resolución crece casi exponencialmente con el tamaño del número. En una computadora cuántica (usando el algoritmo de Shor), este problema no es intratable.

Para ello es necesario poner en superposición unos pocos miles de qbits, calcular los restos de una operación del tipo \(g^x \bmod N\) y aplicar la transformada cuántica de Fourier, que nos permitirá encontrar el período con que se repiten. Mediante una serie de cálculos que surgen del teorema de Euler podremos obtener 2 números que comparten divisores con \(N\). Y finalmente, usando el algoritmo de Euclides, podemos encontrar esos divisores, que serán precisamente los números primos que queremos encontrar.

La misma lógica aplica a todos los algoritmos asimétricos basados en el problema del logaritmo discreto, incluidos los de curvas elípticas.

En la práctica, esos pocos miles de qbits necesitan ser qbits netos (con los errores corregidos), y para fabricar cada uno hacen falta muchos qbits brutos. Cuántos en total depende de la tecnología, y las estimaciones para romper RSA-2048 vienen bajando rápido: en 2019 se hablaba de 20 millones de qbits brutos, en 2025 de [menos de un millón](https://arxiv.org/abs/2505.15917) y en 2026 de [menos de cien mil](https://arxiv.org/abs/2602.11457), e incluso menos con otros supuestos sobre el hardware. Las computadoras cuánticas más grandes de hoy apenas superan los 1000 qbits brutos, y solo se ha logrado obtener a partir de ellos algunas decenas de qbits netos.

Ahora bien, ¿cuánto falta para que podamos hacer esto? No lo sabemos con certeza, pero nadie está esperando a averiguarlo. A fines de 2026, el NIST (el organismo de estándares de Estados Unidos) [adelantó sus plazos](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition): desaconseja usar RSA después de 2028 y planea dejar de permitirlo después de 2032.

¿Qué alternativas hay? Hace tiempo que se buscan desafíos matemáticos que sean intratables incluso para una computadora cuántica. Hasta donde sabemos, entre ellos están los problemas basados en retículas, los basados en funciones hash, los basados en códigos correctores de errores y los basados en ecuaciones cuadráticas multivariables. No es un camino libre de tropiezos: en 2022, dos candidatos (SIKE y Rainbow) fueron rotos con computadoras comunes. Pero ya hay reemplazos listos: en 2024 el NIST publicó los [primeros tres estándares poscuánticos](https://csrc.nist.gov/pqc-standardization), dos basados en retículas y uno en funciones hash.

*Parte de este artículo sigue a ["Shor, I'll do it"](https://scottaaronson.blog/?p=208), de Scott Aaronson.*
