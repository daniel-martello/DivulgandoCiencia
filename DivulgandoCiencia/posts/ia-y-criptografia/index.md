---
title: "IA y criptografía: qué pasó realmente en las últimas semanas"
date: 2026-12-05
categories:
  - "inteligencia-artificial"
  - "criptografia-y-seguridad"
  - "computacion-cuantica"
  - "noticias"
coverImage: "portada.jpg"
---

Estas semanas hubo anuncios sobre la capacidad de la IA para encontrar debilidades criptográficas. Algunos son resultados concretos; otros, avances teóricos o simples rumores. Ponerlos en la misma bolsa hace parecer que «se rompió la criptografía», cuando eso no es lo que sabemos.

**1. RSA-2048.** Circuló el rumor de que una IA había logrado romperlo. Hasta ahora no hay una demostración pública, factores publicados ni confirmación independiente que lo respalde.

**2. Logaritmo discreto.** Liu, Zhang y Ren propusieron un algoritmo con una mejora teórica para resolver este problema, del que depende la seguridad de las curvas elípticas. Un análisis posterior concluyó que, tal como está especificado, es más lento que una búsqueda exhaustiva para cualquier tamaño práctico. Es un resultado para estudiar, no una forma de recuperar hoy claves privadas.

**3. HAWK.** Aquí sí hubo una debilidad concreta: Anthropic encontró, a fines de julio, un ataque que redujo considerablemente la seguridad de este candidato a firma poscuántica. Sus autores lo retiraron del proceso de NIST. HAWK no era uno de los estándares poscuánticos ya aprobados ni protegía sistemas en producción.

**4. ML-KEM y ML-DSA.** Anthropic presentó un nuevo algoritmo cuántico contra ciertos problemas de retículos estructurados. Es relevante para la investigación futura, pero aplicado a los parámetros actuales de esos estándares requiere muchísimo más cómputo que los ataques ya conocidos. No los ha quebrado.

**5. Criptografía en uso.** Este es el anuncio que más atención merece: Anthropic y OpenAI comunicaron que encontraron debilidades en sistemas criptográficos que hoy protegen Internet. No revelaron qué algoritmos están afectados ni cómo funcionan los ataques. Las agencias estadounidenses dicen que no ven una amenaza inmediata y generalizada, pero la NSA pidió acelerar la transición poscuántica. No podemos concluir a partir de ese comunicado que P-256, Curve25519 o RSA hayan sido quebrados.

## ¿Qué hacemos?

Seguir adoptando los estándares poscuánticos de NIST, inventariar dónde usamos criptografía de clave pública (incluidas RSA y las curvas elípticas), priorizar los datos que deben permanecer confidenciales durante años y preparar sistemas capaces de cambiar de algoritmo. Acelerar, sí; anunciar una ruptura general de la criptografía, todavía no.

*Publicado originalmente en [LinkedIn](https://www.linkedin.com/pulse/ia-y-criptograf%C3%ADa-que-paso-realmente-en-las-%C3%BAltimas-semanas-martello-s3nwf).*
