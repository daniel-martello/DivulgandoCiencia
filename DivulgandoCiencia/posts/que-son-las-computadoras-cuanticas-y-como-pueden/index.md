---
aliases:
  - "/que-son-las-computadoras-cuanticas-y-como-pueden-romper-los-cimientos-de-la-criptografia-actual/"
title: "Qué son las computadoras cuánticas, qué pueden hacer y qué no"
date: 2019-09-01
lastmod: 2027-01-01
categories:
  - "computacion-cuantica"
  - "mecanica-cuantica"
  - "tecnologia"
coverImage: "Sin-titulo.jpg"
---

Más allá del hype creado por muchos artículos de divulgación, una computadora cuántica no es una computadora común pero más rápida, y tampoco puede resolver cualquier problema. Es una máquina distinta, que para unos pocos problemas específicos tiene una ventaja enorme y para todos los demás no sirve de mucho.

Veamos qué es, para qué sirve y, sobre todo, cuáles son sus límites. Sin fórmulas.

## Qué es un qbit

Una computadora clásica, como tu teléfono, procesa bits. Un bit solo puede valer 0 o 1.

Una computadora cuántica utiliza las leyes de la mecánica cuántica para implementar el qbit. Un qbit es un sistema físico con dos estados posibles, por ejemplo el espín de un electrón. Al igual que su equivalente clásico, es la unidad de procesamiento de información. Pero, a diferencia del bit, puede estar en una superposición arbitraria de ambos estados.

Con varios qbits la cosa se pone interesante. Dos qbits pueden estar en una superposición de 4 combinaciones, tres qbits en una de 8, y cada qbit que se agrega duplica la cantidad. Con 300 qbits hay más combinaciones que átomos en el universo observable.

## El poder y el talón de Aquiles

La superposición cuántica es una de las claves de la computación cuántica y a la vez su talón de Aquiles.

Es una clave porque una sola operación actúa sobre todas las combinaciones a la vez. David Deutsch, uno de los pioneros de la computación cuántica, lo interpreta literalmente: para él, el cálculo ocurre en múltiples universos, como propone la interpretación de "Muchos Mundos". No hace falta estar de acuerdo con él para construir o usar una de estas máquinas: las cuentas dan lo mismo.

Y es su talón de Aquiles porque esa superposición no se puede mirar. Para obtener un resultado concreto hay que medir y, al hacerlo, la superposición se destruye: vemos una sola combinación, al azar, y las demás se pierden. Si todo terminara ahí, una computadora cuántica sería una forma carísima de tirar los dados.

Lo que la salva es la **interferencia**. Igual que dos olas pueden sumarse o anularse, las alternativas de una superposición pueden reforzarse o cancelarse entre sí. Un algoritmo cuántico es una coreografía pensada para que las respuestas equivocadas se cancelen y las útiles se refuercen antes de medir. Lo explico con más detalle en [La intuición correcta detrás de la Computación Cuántica]({{< relref "posts/intuicion-computacion-cuantica" >}}).

De ahí sale el límite más importante: solo hay una gran ventaja cuando el problema tiene alguna estructura que la interferencia pueda aprovechar. Y eso pasa en pocos casos.

## Qué pueden hacer

**Simular la naturaleza.** Fue la idea original de Richard Feynman, a principios de los 80, y probablemente sea el uso más valioso. Las moléculas y los materiales obedecen a la mecánica cuántica, y una computadora clásica se ahoga rápido tratando de calcular con exactitud cómo se comportan sus electrones, porque las combinaciones también se duplican con cada uno que se agrega. Una computadora cuántica habla ese idioma de forma nativa. Un ejemplo muy estudiado es [la enzima con la que algunas bacterias capturan el nitrógeno del aire](https://arxiv.org/abs/1605.03590). Entenderla podría ayudar a fabricar fertilizantes con mucha menos energía.

**Romper parte de la criptografía actual.** El algoritmo de Shor, de 1994, permite encontrar los factores primos de un número enorme, algo que se cree intratable para una computadora clásica. De esa dificultad depende RSA, uno de los sistemas que protegen la información que enviamos por internet. Todavía no existe una máquina capaz de hacerlo a esa escala, pero los reemplazos ya están listos. El cómo, paso a paso, está en [Algoritmo de Shor]({{< relref "posts/algoritmo-de-shor-o-como-las-computadoras" >}}).

**Acelerar búsquedas, aunque no tanto.** El algoritmo de Grover, de 1996, sirve para buscar una opción entre muchas cuando no hay ninguna pista de dónde está. Entre un millón de opciones, necesita unos 800 pasos en lugar de cientos de miles de intentos. Suena espectacular, pero los pasos de una computadora cuántica son mucho más lentos que los de una clásica, y corregir sus errores los hace más lentos todavía. En las primeras máquinas útiles, [es probable que esa ventaja no alcance](https://arxiv.org/abs/2011.04149).

## Qué no pueden hacer

**Resolver lo incomputable.** Hay problemas que ninguna computadora puede resolver, ni con todo el tiempo del mundo. El más famoso es el problema de la parada: no puede existir un programa que, ante cualquier otro programa, diga siempre si va a terminar o si va a quedarse corriendo para siempre. Lo que no puede resolver una computadora clásica (una máquina de Turing) sigue siendo incomputable en una computadora cuántica. De hecho, todo lo que hace una computadora cuántica lo podría hacer una clásica, si le diéramos suficiente tiempo y memoria. La diferencia es la velocidad, no qué se puede calcular.

**Resolver rápido cualquier problema difícil.** Armar los horarios perfectos de una universidad o encontrar la ruta óptima para un camión con cientos de entregas son problemas endiablados, de los llamados NP-difíciles. Se suele decir que una computadora cuántica probaría todas las opciones a la vez y listo. No es así: nadie conoce un algoritmo cuántico que los resuelva rápido en todos los casos, y [hay buenas razones para sospechar que no existe](https://arxiv.org/abs/quant-ph/9701001), aunque nadie lo demostró.

**Romper toda la criptografía.** Shor ataca a RSA, Diffie-Hellman y las curvas elípticas. El cifrado simétrico, como AES-256, resiste: contra él lo mejor que se conoce es, en esencia, Grover, que no alcanza ni de cerca.

**Reemplazar a tu computadora.** Para navegar, escribir, ver videos o llevar una planilla no aportan nada. Lo más probable es que nunca tengas una en tu casa: se usarán a distancia, para tareas puntuales y junto con computadoras clásicas.

| Problema | Ventaja cuántica |
|---|---|
| Simular moléculas y materiales | Enorme en algunos casos |
| Factorizar números enormes | Enorme, hasta donde sabemos |
| Buscar sin ninguna pista | Moderada |
| Problemas NP-difíciles en general | Moderada, en el mejor de los casos |
| Tareas de todos los días | Ninguna |
| Problemas incomputables | Ninguna |

## Por qué es tan difícil construirlas

Los qbits son muy delicados. Una vibración, un poco de calor o una onda electromagnética alcanzan para arruinar la superposición. Es lo que se llama [decoherencia]({{< relref "posts/the-problem-with-quantum-computers-scientific" >}}).

Por eso muchas de estas máquinas trabajan a temperaturas cercanas al cero absoluto. La estructura dorada que se ve en la foto de portada, que parece una lámpara de lujo, es sobre todo un sistema de enfriamiento. El procesador es un chip pequeño que va en la parte de abajo.

Aun así, los qbits se equivocan demasiado. La solución es combinar muchos qbits imperfectos para formar uno confiable. Esa corrección de errores ya funciona en el laboratorio, pero es cara: según la tecnología, puede hacer falta desde unas decenas hasta más de mil qbits físicos por cada qbit confiable.

## En qué punto estamos

A comienzos de 2027, las computadoras cuánticas existen y funcionan, pero todavía son sobre todo instrumentos de laboratorio. Ya hubo demostraciones en las que superan a las mejores supercomputadoras. En 2025, por ejemplo, Google informó un cálculo de física [unas 13.000 veces más rápido](https://blog.google/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/) que el mejor método clásico conocido. Pero son problemas elegidos con cuidado, y hasta ahora ninguno resolvió algo de utilidad práctica que no se pudiera hacer de otra manera.

Además, la vara se mueve. En 2019, Google estimó que a una supercomputadora le llevaría 10.000 años repetir uno de sus cálculos. Dos años después, un grupo de investigadores [lo logró en unas 15 horas](https://arxiv.org/abs/2111.03011) con computadoras clásicas y un algoritmo mejor.

¿Cuándo serán útiles de verdad? No lo sabemos con certeza. Cuando escribí la primera versión de este artículo, en 2019, se hablaba de entre 10 y 30 años. Desde entonces el avance fue rápido, y varias empresas prometen máquinas con corrección de errores antes de 2030. Conviene tomar esas fechas como objetivos, no como hechos.

En resumen, una computadora cuántica no es una máquina mágica que prueba todo y elige lo correcto. Es una herramienta muy especializada, con límites claros. Pero entre los pocos problemas donde brilla está nada menos que entender cómo funciona la materia.
