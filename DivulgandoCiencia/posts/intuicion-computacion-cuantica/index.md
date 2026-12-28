---
title: "La intuición correcta detrás de la Computación Cuántica"
date: 2026-05-12
categories:
  - "computacion-cuantica"
  - "mecanica-cuantica"
  - "tecnologia"
coverImage: "portada.jpg"
---

Hay un concepto que se repite con frecuencia en artículos de divulgación sobre las computadoras cuánticas: que la ventaja cuántica de ellas se debe a que “prueban todas las respuestas al mismo tiempo”. Si bien la frase no es completamente errónea, dicha de ese modo puede llevar a una idea equivocada.

Una computadora cuántica no funciona como un conjunto de múltiples computadoras clásicas en paralelo que prueban todas las soluciones y después simplemente elige la correcta. Lo que hace es más sutil.

Un sistema cuántico opera sobre una superposición de muchas configuraciones al mismo tiempo. En ese sentido, sí hay una forma de paralelismo. Pero no es paralelismo clásico, como si tuviéramos millones de procesadores evaluando millones de casos por separado. Es una sola evolución física actuando sobre un estado cuántico que contiene muchos componentes simultáneamente.

El problema fundamental es que una computadora cuántica no puede “leer” todos esos caminos. Si uno mide la superposición, el sistema colapsa y entrega un solo resultado al azar. Así que, a todo efecto práctico, el resultado obtenido casi seguro no será el correcto. La superposición por sí sola no resuelve nada.

El verdadero poder aparece cuando el algoritmo cuántico logra modificar las amplitudes y las fases de esos caminos en paralelo antes de medir. La computación cuántica no consiste en mirar todas las respuestas. Consiste en transformar la estructura de la superposición para que, cuando finalmente midamos, la respuesta buscada tenga mucha más probabilidad de aparecer.

Dicho de otra manera: la computadora cuántica no encuentra la respuesta porque la ve. La hace emerger.

## El oráculo

En muchos algoritmos cuánticos aparece una pieza clave: el oráculo.

El nombre puede confundir, porque suena a una entidad misteriosa que conoce la solución. Pero un oráculo cuántico no es un observador, ni una inteligencia, ni una caja mágica que tiene la respuesta. Es una implementación física de la lógica del problema. Es como revisar un sudoku: comprobar si una solución está bien es fácil, aunque uno no sepa cuál es la solución.

Su función es actuar sobre toda la superposición, operando de manera distinta sobre los estados que cumplen cierta condición y sobre los que no la cumplen.

Por ejemplo, en un oráculo de fase, si un estado |x⟩ no satisface la condición, queda igual. Si la satisface, su fase se invierte.

¿Pero en qué se diferencia esto de una “medición”? Este punto es contraintuitivo.

Uno podría decir: “Si el oráculo hace una cosa cuando la respuesta es correcta y otra cuando no lo es, entonces está midiendo”. Después de todo, un amperímetro hace algo parecido: si hay corriente, deflecta una aguja; si no hay corriente, no la deflecta.

Pero la diferencia no está en si la interacción es condicional a algo que pasó. La diferencia está en si esa condición queda registrada fuera del sistema cuántico.

Un amperímetro mide porque deja un registro físico macroscópico. La aguja termina en una posición diferente según haya o no corriente. El aparato queda correlacionado con el sistema. La información salió del sistema original y quedó escrita en otro lugar.

Eso es medición.

Y el registro no tiene por qué ser grande. Alcanza con que otro qubit guarde el dato para que la interferencia se arruine. Por eso, los oráculos que usan qubits auxiliares para hacer sus cuentas después las deshacen, paso por paso, hasta borrar ese rastro.

El oráculo, en cambio, al terminar no deja ningún registro. No hay aguja, no hay bit clásico, no hay detector, no hay memoria externa que diga qué estado fue marcado. El cambio queda dentro del propio estado cuántico, como un cambio de fase.

Entonces: cambiar un estado no es necesariamente medirlo. Medirlo implica dejar una huella física distinguible de lo que ocurrió.

El oráculo cambia el estado. El sensor registra el estado. Esa distinción es fundamental.

## Transformación unitaria: tocar sin destruir

La razón técnica por la que el oráculo puede actuar sobre la superposición sin destruirla es que es una transformación unitaria.

Una transformación unitaria modifica el estado cuántico, pero preserva su coherencia. Conserva la probabilidad total, es reversible por construcción, y no expulsa información clásica al entorno.

Una medición, en cambio, no es simplemente una modificación del estado. Es una interacción que correlaciona el sistema con un registro externo al sistema. Una vez que esa información se amplifica en el aparato y en el entorno, la fase cuántica deja de estar disponible para producir interferencia útil.

Una frase lo resume bastante bien: una transformación unitaria deforma la onda; una medición la correlaciona con un registro externo.

El oráculo pertenece al primer caso. El amperímetro, el detector y el sensor pertenecen al segundo.

Por eso el oráculo puede “tocar” la superposición sin destruirla. No porque no interactúe con ella, sino porque interactúa sin convertir esa interacción en información clásica.

El clásico experimento de la doble ranura ayuda a ver este fenómeno con más claridad.

Una onda puede atravesar una ranura (o dos) y cambiar su forma. Puede difractarse, interferir consigo misma y modificar su evolución. Pero la ranura, por sí sola, no guarda un registro de por dónde pasó la onda. No hay una memoria física que diga “pasó por acá”.

Un sensor en la ranura, en cambio, está diseñado exactamente para eso: para cambiar de estado cuando algo pasa. Queremos que haga “clic”. Ese clic puede ser una corriente, una señal eléctrica, un bit en memoria o una cascada de amplificación. A partir de ese momento, la información del camino queda correlacionada con el aparato y con el entorno.

Eso es lo que destruye la interferencia.

No porque el universo “se entere” en un sentido místico, sino porque el camino quedó registrado fuera de la onda. Con un solo qubit que guarde el dato ya alcanza, pero ese rastro todavía se podría borrar. En un sensor, en cambio, la información se dispersa por el entorno y, en la práctica, ya no hay vuelta atrás. Es lo que se llama [decoherencia]({{< relref "posts/the-problem-with-quantum-computers-scientific" >}}). El sistema ya no puede recombinarse limpiamente como antes.

La ranura modifica sin registrar. El sensor registra. El oráculo, idealmente, modifica sin registrar, al igual que la ranura. En ese sentido, el oráculo se parece más a una ranura lógica que a un amperímetro.

## El oráculo marca, pero no resuelve

Después de aplicar el oráculo, todavía no tenemos la respuesta.

Esto es importante. Si el oráculo fuera una medición encubierta, entonces ya tendríamos la solución. Pero no la tenemos. Lo único que tenemos es una diferencia de fase dentro de la superposición. Esa diferencia debe convertirse en una diferencia de probabilidad medible.

Ahí entra la interferencia. Los algoritmos cuánticos están diseñados para usar esas fases de manera inteligente. Algunas amplitudes se cancelan entre sí mediante interferencia destructiva. Otras se refuerzan mediante interferencia constructiva.

En algoritmos como Grover, se repite un proceso de marcado y amplificación hasta que la probabilidad de medir la solución correcta se vuelve lo suficientemente alta como para confiar en el resultado. Hay que saber cuándo parar: si se repite de más, la probabilidad vuelve a bajar.

¿Cuánto se gana? Para encontrar una opción entre un millón, probando de a una harían falta, en promedio, medio millón de intentos. A Grover le alcanzan unos 785 pasos. Es una ventaja enorme, pero no es magia: la cantidad de pasos crece como la raíz cuadrada de la cantidad de opciones.

Ese es el punto fino: la respuesta no aparece porque el algoritmo la haya “visto”. Aparece porque el algoritmo reorganizó las probabilidades al punto que la respuesta correcta es, por lejos, la más probable.

El ciclo completo, en un algoritmo como Grover: la superposición permite sostener muchos caminos abiertos en simultáneo. El oráculo introduce una marca en los estados que satisfacen la condición lógica, una diferencia de fase. El algoritmo usa la interferencia para que esa diferencia de fase se convierta en una diferencia de probabilidad. Y finalmente, la medición extrae un único resultado clásico: casi siempre, el correcto. Comprobar el resultado es fácil: si falla, se repite todo.

No todos los algoritmos cuánticos siguen esta receta. El [algoritmo de Shor]({{< relref "posts/algoritmo-de-shor-o-como-las-computadoras" >}}), por ejemplo, no marca una respuesta: usa la interferencia para revelar un patrón que se repite, y una computadora clásica termina la cuenta. Pero la idea de fondo es la misma: hacer que la interferencia trabaje antes de medir.

Una conclusión importante es que la medición no es el cálculo cuántico. La medición es el final del proceso. El cálculo ocurre antes, mientras el sistema todavía mantiene coherencia. Durante esa etapa, la máquina trabaja con amplitudes, fases e interferencias. No trabaja con respuestas clásicas ya definidas. Por eso, la computadora cuántica calcula, en cierto sentido, “sin mirar”. Aplica transformaciones unitarias, conserva la superposición, modifica fases, organiza interferencias y recién al final permite la medición.

## Recapitulando

Una computadora cuántica no prueba todas las respuestas para después elegir la correcta. Transforma una superposición, sin dejar registro de lo que pasa en cada camino, hasta que la respuesta buscada es la más probable. Recién ahí mide.

La computación cuántica vive justamente en ese espacio delicado entre interactuar y medir: modificar sin registrar, marcar sin revelar, calcular sin mirar.
