---
title: "Criptografía: encriptación simétrica vs asimétrica"
date: 2021-03-09
categories:
  - "criptografia-y-seguridad"
  - "matematicas"
  - "tecnologia"
coverImage: "criptografia.jpg"
---

La encriptación es un proceso reversible que convierte datos legibles en un formato ilegible (cifrado) utilizando algoritmos matemáticos de transformación y una llave (clave).

El objetivo principal es proteger la confidencialidad de los datos, asegurando que solo las partes autorizadas puedan acceder a la información original utilizando la misma llave (simétrico) u otra llave (asimétrico).

En la encriptación simétrica se utiliza la misma llave para encriptar y para desencriptar. Encriptar y desencriptar usando la llave es un proceso rápido y no demandante en términos computacionales. Desencriptar sin la llave es computacionalmente inviable (llevaría más tiempo que la edad del universo). El algoritmo de encriptación simétrica más usado es AES, que admite llaves de 128, 192 o 256 bits. A la versión con la llave más larga se la conoce como AES-256.

![](images/imagen.png)

El problema es cómo compartir la llave entre ambas puntas. Cualquier hacker que intercepte la llave de encriptación podrá desencriptar el mensaje con facilidad.

Para solucionar este problema se inventó la encriptación asimétrica. En la encriptación asimétrica se generan 2 llaves en vez de una, una llave privada que no se comparte y una llave pública que se comparte libremente. Estas llaves se crean en pares, es decir están relacionadas entre sí a través de un cálculo matemático que generalmente se basa en el uso de números primos enormes (de cientos de dígitos). Un número primo es un número que no tiene divisores, excepto los triviales (1 y sí mismo).

La llave pública que se comparte sirve para encriptar. Cualquiera puede encriptar un mensaje, incluso un hacker podría. Lo importante es que, una vez encriptado, el mensaje solo se puede desencriptar con la llave privada, que solo la tiene el que la creó.

![](images/imagen-1.png)

Con la llave pública un hacker no puede desencriptar un mensaje encriptado con esa misma llave pública.

Para entender por qué pasa eso, usaremos una analogía. Imaginemos una cerradura que tiene 3 posiciones. A la derecha y a la izquierda la cerradura está cerrada, arriba está abierta. Ambas llaves entran y giran la cerradura, pero en direcciones contrarias. En este ejemplo la llave pública solo puede girar en sentido antihorario, mientras que la llave privada solo puede girar en sentido horario.

![](images/imagen-2.png)

Si guardamos nuestra información en una bóveda con este candado imaginario y cerramos el candado con la llave pública (encriptación) la cerradura quedará en la posición de la izquierda como muestra la siguiente figura.

![](images/imagen-4.png)

Está claro que con la misma llave pública (que cualquiera puede tener), no se puede abrir este candado, pues esta llave solo puede girar en sentido antihorario y más antihorario de lo que ya está la cerradura no se puede estar. Sin embargo, sí puede abrirse con la llave privada, ya que esta llave gira en sentido horario. Y esta llave solo la tiene el que creó el par de llaves y jamás la compartió.

Nótese que, si ahora cerráramos la cerradura con la llave privada, solo podría abrirse con la llave pública.

![](images/imagen-5-1024x290.png)

Pero la llave pública la puede tener cualquiera. Por eso no sirve para garantizar confidencialidad, pero sí la autenticidad del remitente. Este proceso de que cualquiera pueda abrir algo que **solamente yo pude haber cerrado** (porque soy el único que posee la llave privada ya que yo la creé y no se la compartí a nadie) es una forma de asegurar que ese contenido solo puede venir de mí y de nadie más. A esto se lo llama firma digital. La imagen de "cerrar con la llave privada" describe bien a RSA, el algoritmo que veremos enseguida. Otros sistemas firman con operaciones distintas, pero la idea es la misma: solo el dueño de la llave privada puede firmar, y cualquiera puede comprobarlo con la pública.

## En la práctica se usan las dos juntas

Si la encriptación asimétrica resuelve el problema de compartir la llave, ¿por qué no usarla para todo? Porque es muchísimo más lenta que la simétrica y no está pensada para encriptar grandes cantidades de datos. La solución es combinarlas y quedarse con lo mejor de cada una:

1. Con criptografía asimétrica, las dos puntas se ponen de acuerdo en una llave secreta, aunque alguien esté espiando la conexión.
2. Con esa llave, que ahora tienen ambas, encriptan todos los datos usando un algoritmo simétrico, como AES.

Esto es lo que pasa cada vez que entramos a una página cuya dirección empieza con https. El navegador y el sitio acuerdan una llave nueva para esa conexión, y todo lo que viaja después va encriptado con ella. La firma digital también participa: el sitio presenta un certificado, firmado por una entidad en la que el navegador confía, y demuestra que tiene la llave privada que le corresponde. Así sabemos que estamos hablando con el sitio verdadero y no con un impostor que nos pasó su propia llave pública.

## Los problemas matemáticos detrás de las llaves

El primer gran algoritmo de encriptación asimétrica fue el RSA. Gracias a la criptografía de llave pública podemos compartir información de manera segura por internet. RSA, en particular, utiliza una propiedad de los números primos: son fáciles de multiplicar, pero el camino inverso, factorizar el resultado, es extremadamente difícil. Esto significa que es fácil generar 2 números primos de, digamos, 300 dígitos cada uno y multiplicarlos para obtener un número de 600 dígitos. Este número solo tendrá 2 divisores no triviales (factores), que serán precisamente esos 2 números primos. Encontrar esos 2 números (factorización en factores primos) es una tarea para la cual no se conoce un algoritmo eficiente en una computadora clásica, es decir, que la resuelva en tiempos polinómicos (razonables). Tampoco se demostró que no pueda existir. Encontrar esos 2 números primos permitiría romper el algoritmo de encriptación RSA, pero con números de cientos de dígitos puede llevar millones de años, incluso con la supercomputadora más avanzada que existe hoy.

Existen otros algoritmos asimétricos que no se basan en la factorización de números enormes sino en la resolución del logaritmo discreto, otro problema de gran dificultad. Este problema tiene la ventaja de que puede plantearse sobre una estructura matemática conocida como curvas elípticas, donde resulta todavía más difícil de resolver, y eso permite usar llaves mucho más cortas: una de [unos 224 bits](https://keylength.com/en/4) da una seguridad comparable a la de RSA con 2048 bits. Dos ejemplos son ECDH, que sirve para que las dos puntas acuerden una llave secreta, y ECElGamal, que sirve para encriptar.

## La amenaza cuántica

La criptografía nos da seguridad. Sin embargo, los demonios existen, y uno de ellos se llama computadora cuántica, que, aunque por ahora se encuentra en su infancia, tiene en teoría la capacidad de factorizar números enormes y resolver el problema del logaritmo discreto muy rápidamente. El cómo está explicado en [Algoritmo de Shor]({{< relref "posts/algoritmo-de-shor-o-como-las-computadoras" >}}).

La amenaza es para la encriptación asimétrica: tanto RSA como las curvas elípticas caerían. La simétrica resiste mucho mejor, y no se conoce ningún ataque cuántico que ponga en peligro a AES-256.

¿Cuándo ocurrirá? Nadie lo sabe con certeza. En una [encuesta de 2025](https://postquantum.com/security-pqc/quantum-threat-timeline-report-2025/) a 26 expertos, la probabilidad promedio de que ocurra dentro de los próximos 10 años quedó entre el 28% y el 49%, según cómo se interpreten las respuestas. Para dentro de 20 años, el 92% de ellos la ubicó en 50% o más.

La buena noticia es que los reemplazos ya están en uso. Los algoritmos poscuánticos se basan en problemas matemáticos que, hasta donde sabemos, son intratables incluso para una computadora cuántica. En 2024, el NIST (el organismo de estándares de Estados Unidos) publicó los [primeros tres estándares](https://csrc.nist.gov/pqc-standardization), y a fines de 2026 la criptografía poscuántica ya protegía [el 73% del tráfico web de personas](https://www.pymnts.com/cybersecurity/2026/cloudflare-reports-73-percent-of-connections-are-post-quantum-encrypted/) que pasa por Cloudflare, una de las redes más grandes de internet. El mismo NIST [ya desaconseja](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition) las curvas elípticas de menos de 384 bits, que son las más usadas, y planea dejar de permitir RSA y el resto de las curvas después de 2032.
