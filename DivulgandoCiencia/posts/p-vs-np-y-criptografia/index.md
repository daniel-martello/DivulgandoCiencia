---
title: "La IA multiagéntica ataca uno de los siete Problemas del Milenio, del que depende la mayor parte de la criptografía: ¿es P = NP?"
date: 2026-11-26T22:15:00-03:00
categories:
  - "inteligencia-artificial"
  - "matematicas"
  - "criptografia-y-seguridad"
  - "computacion-cuantica"
coverImage: "portada.jpg"
---

Toda la seguridad digital descansa sobre la criptografía computacional y esta, a su vez, sobre una apuesta que nadie pudo demostrar: que existen problemas fáciles de verificar, pero imposibles de resolver en un tiempo razonable.

Esa apuesta tiene nombre: P vs NP. La pregunta es simple. Si una solución se puede comprobar rápido, ¿también se puede encontrar rápido? Veamos un ejemplo: un sudoku resuelto se verifica en segundos; resolverlo puede llevar horas. ¿Esa asimetría es una ley de la naturaleza o solo falta de ingenio? Hace más de 50 años que nadie lo sabe.

La criptografía vive de esa asimetría. Romper una clave es buscar algo sumamente difícil de encontrar, pero que, una vez encontrado, se reconoce al instante. Si P = NP, esa búsqueda dejaría de ser difícil. Caería la seguridad de la mayoría de los algoritmos computacionales: no solo RSA, Diffie–Hellman y curvas elípticas, ya vulnerables al algoritmo de Shor en una computadora cuántica suficientemente grande (que todavía no existe), sino también AES (criptografía simétrica), SHA (hashing) y todos los algoritmos de criptografía post-cuántica (PQC) que el mundo está adoptando ahora mismo para protegerse de las computadoras cuánticas.

La PQC se diseñó para resistir a Shor, no a P = NP. Lo que hizo fue cambiar problemas que Shor rompe por otros que, hasta donde sabemos, no rompe. Pero esos problemas nuevos siguen estando dentro de NP.

En otras palabras, casi toda la criptografía moderna se apoya en las funciones de un solo sentido: fáciles de calcular, difíciles de invertir. Si P = NP, esas funciones no pueden existir. No caería un algoritmo: caerían los fundamentos con los que se construyen todos.

La mayoría de los expertos cree que P ≠ NP, pero no está demostrado. Hoy hay sistemas de IA multiagéntica intentando atacar el problema, con una condición clave: un resultado solo cuenta si la demostración pasa por un verificador formal. Las chances son bajas, pero la disciplina es la correcta: generar no es demostrar.

Y quizás ni siquiera sea la pregunta correcta. Una eventual demostración de que P = NP podría no decir cómo construir el algoritmo, o dar uno polinomial en los papeles e inservible en la práctica. Y, al revés, P ≠ NP tampoco nos salvaría. RSA y Diffie–Hellman nunca dependieron de P ≠ NP, sino de problemas más específicos, y Shor los rompe sin tocar esa pregunta. Lo mismo pasó con dos candidatos post-cuánticos, Rainbow y SIKE, que cayeron con ataques clásicos.

¿Qué alternativas nos quedarían en un mundo donde P = NP? Hay otro tablero. La distribución cuántica de claves (QKD) no apuesta a que un cálculo sea difícil, sino a que la física no se deja engañar: medir un fotón lo altera, y un estado cuántico no se puede copiar. Un espía siempre deja huellas. Esa seguridad no depende del poder de cómputo del atacante: ni P = NP ni una computadora cuántica la cambian. El protocolo es seguro por las leyes de la física. Lo vulnerable no es la idea, sino su implementación y lo que la rodea.

La QKD distribuye la clave; no protege el sistema entero. Si el canal se autentica con firmas convencionales, o si la clave termina alimentando a AES, la cadena vuelve a depender de la matemática. Además, exige una arquitectura específica (fibra, hardware dedicado e infraestructura) que hoy no está en todos lados.

La lección es incómoda: nuestra seguridad no está demostrada, está apostada. Y una apuesta se gestiona. Migrar a PQC ya, con la agilidad necesaria para cambiar de algoritmo cuando haga falta. Combinar esquemas en lugar de confiar en uno solo. Invertir en criptoanálisis para encontrar las grietas antes que el adversario. Y explorar la QKD donde lo que está en juego lo justifique.
