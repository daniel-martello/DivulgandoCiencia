---
aliases:
  - "/anatomia-de-una-funcion-hash-el-secreto-de-la-irreversibilidad-criptografica/"
title: "Anatomía de una Función Hash: El Secreto de la Irreversibilidad Criptográfica"
date: 2025-06-22
categories:
  - "criptografia-y-seguridad"
  - "matematicas"
  - "tecnologia"
coverImage: "Sin-titulo.png"
---

En criptografía un hash es una transformación que cambia el mensaje de entrada por otro mensaje llamado “hash”, que funciona como una especie de huella digital de ese mensaje: “hashear” un mismo mensaje siempre nos devolverá el mismo hash. Pero, a su vez, es virtualmente imposible, partiendo del hash, encontrar cuál fue el mensaje que lo generó.

El Hashing lo utilizamos sin darnos cuenta cada vez que creamos una contraseña en un sitio. El servidor nunca debería almacenar la contraseña en texto plano, sino un hash de ella. Si un ciberatacante roba la base de datos de contraseñas, solo robará los hashes, y es virtualmente imposible revertir el hash para obtener la contraseña. Eso sí, si la contraseña es débil, se la puede adivinar probando. Otro uso es la firma de documentos digitales, para autenticar la propiedad de ellos. Lo que firmamos no es un documento sino un hash del mismo. Esto se debe a que la firma digital es una "encriptación asimétrica" que es computacionalmente demandante, en especial si el documento es pesado.

## Una función de una sola vía

Se dice que un hash es una “función de una vía” (OWF, por sus siglas en inglés). Una OWF es una definición computacional, e implica que la transformación es computacionalmente simple en un sentido (puede resolverse en tiempo polinómico) mientras que, en el otro sentido, es computacionalmente inviable (no existe un algoritmo eficiente que pueda, dada una salida, encontrar una entrada que la genere con probabilidad no despreciable en tiempo no exponencial). En otras palabras, decimos que un hash es una función o transformación irreversible.

SHA es la familia de algoritmos de hashing estándar adoptada por la industria. SHA-2, que incluye al conocido SHA-256, sigue siendo segura y es la más usada. SHA-3 es la más nueva: no vino a reemplazarla, sino a ofrecer una alternativa con un diseño interno distinto. SHA-1, en cambio, ya no es segura y [debe abandonarse](https://csrc.nist.gov/Projects/hash-functions/nist-policy-on-hash-functions). Tanto SHA-2 como SHA-3 ofrecen salidas de 224, 256, 384 y 512 bits. Esto significa que no importa cuál sea el tamaño del mensaje de entrada, podría ser un video de alta resolución de 30 GB, o un disco SSD de 2 TB o un archivo de texto de 15 bytes, todos ellos generarán un hash del mismo tamaño fijo: 224, 256, 384 o 512 bits, dependiendo de la versión de hash que usemos.

Además, un cambio mínimo en el mensaje cambia el hash por completo. Veamos el SHA-256 de dos palabras que solo difieren en una mayúscula:

- **hola**: `b221d9dbb083a7f33428d7c2a3c3198ae925614d70210e28716ccaa7cd4ddb79`

- **Hola**: `e633f4fc79badea1dc5db970cf397c8248bac47cc3acf9915ba60b5d76b0e88f`

De los 256 bits del hash cambiaron 138, más de la mitad. A esto se lo llama “efecto avalancha”.

## Las colisiones y la paradoja del cumpleaños

Que el hash tenga siempre un tamaño fijo tiene consecuencias importantes. Si el espacio de posibles mensajes de entrada es considerablemente mayor que el espacio de posibles mensajes de salida, entonces varios mensajes tienen que compartir necesariamente el mismo hash. En la práctica, el número de hashes posibles es digamos 2^512 (para el caso de SHA-512) mientras que los posibles mensajes de entrada son prácticamente infinitos. Si varios mensajes tienen el mismo hash, a esto se lo llama colisión.

Las colisiones tienen aspectos positivos y negativos. Empecemos por los negativos. Si 2 o más mensajes de entrada generan la misma salida, nos enfrentamos a un problema matemático que se lo conoce como la “paradoja del cumpleaños”. La paradoja del cumpleaños se suele expresar así: Imaginemos que estamos en un grupo de gente. ¿Cuántas personas se necesitan para que la probabilidad de encontrar 2 personas que cumplan años el mismo día sea del 50%? Intuitivamente alguien podría decir que, habiendo un espacio de fechas de cumpleaños de 365 días, la cantidad de personas que necesitamos para que se produzca una “colisión” de cumpleaños es de 182 aproximadamente. Pues no. Ni siquiera alcanzan para que haya un 50% de probabilidad de que alguien cumpla años el mismo día que yo, es decir, para una colisión con un día específico: con 182 personas esa probabilidad es del 39%, y para llegar al 50% hacen falta 253. La pregunta era otra. La pregunta era cuál es la cantidad de personas necesarias para que se produzca una colisión cualquiera, no una específica. Y sorprendentemente solo son necesarias 23 personas. Con solo 60 personas, la probabilidad de que exista una colisión ya es del 99,4%, y con 182 es virtualmente del 100% (la certeza absoluta recién llega con 367 personas, contando a los nacidos un 29 de febrero).

Un atacante que quiere romper un sistema basado en hashes no siempre necesita atacar un hash específico. Muchas veces le alcanza con un ataque de colisión, esto es, encontrar dos mensajes cualesquiera, M1 y M2, tal que HASH(M1) = HASH(M2). La paradoja del cumpleaños nos dice exactamente qué tan fácil es esto. Para un hash con una salida de n bits, hay 2^n posibles hashes. En un ataque de fuerza bruta, encontrar el mensaje original de un hash dado implica una complejidad del orden de O[2^n]. Mientras que para un ataque de colisión (Paradoja del Cumpleaños), encontrar dos mensajes cualesquiera que colisionen tiene una complejidad del orden de O[2^(n/2)]. ¡La diferencia es abismal! El espacio de ataque se reduce a su raíz cuadrada. Un hash de 128 bits se transforma en un espacio de ataque de 2^64 operaciones. Pero, ¿por qué es esto tan peligroso en la práctica?

Imagina que un atacante prepara dos contratos: M1 (Contrato legítimo): "Yo, atacante, me comprometo a pagar a la empresa X la suma de $10.000 USD". Y M2 (Contrato malicioso): "Yo, atacante, declaro que la empresa X me cede el control total de sus activos". El atacante modifica sutilmente ambos documentos (añadiendo espacios invisibles, cambiando metadatos, etc.) hasta que, gracias a la paradoja del cumpleaños, encuentra una versión de M1 y M2 que producen el mismo hash. Le presenta a la empresa el contrato M1 para que lo firme digitalmente (recordemos que la firma se aplica sobre el hash). Una vez firmado, el atacante puede sustituir el contrato M1 por el M2. Como ambos tienen el mismo hash, la firma digital será válida para ambos.

Esto no es solo teoría. En 2020, dos investigadores [lograron una colisión de este tipo con SHA-1](https://www.usenix.org/conference/usenixsecurity20/presentation/leurent) y consiguieron que una firma hecha sobre una clave digital valiera también para otra, con una identidad distinta. Estimaron que repetir el ataque alquilando placas de video costaría unos 45.000 dólares.

## ¿Por qué no se puede revertir un hash?

Veamos ahora el aspecto positivo. El hecho de que más de una entrada pueda generar la misma salida (hash) implica que la función hash es matemáticamente irreversible. Esto se debe a que la función no es inyectiva (es una función de muchos-a-uno) y, por lo tanto, no puede tener una inversa matemática bien definida. Aunque se espera que una buena función hash sea sobreyectiva (que cada hash posible tenga al menos una entrada que lo genere), es la falta de inyectividad la que rompe la reversibilidad. Si tenemos un hash y “supiéramos” cómo revertirlo, esto nos llevaría a varios posibles mensajes de entrada, en la práctica, infinitos. Y esto es una ayuda a la irreversibilidad del proceso de hashing.

A menudo se afirma que las funciones hash son irreversibles precisamente por esta razón, porque el espacio de entrada es mucho mayor que el de salida produciendo que múltiples entradas colisionen en una misma salida, y, por lo tanto, la función no tenga una inversa matemática bien definida. Esta irreversibilidad estructural es real, pero no es la única ni la más importante causa de irreversibilidad criptográfica.

Pero pensemos, por ejemplo, si aplicamos SHA-512 a un conjunto de entradas de 128 bits. El espacio de mensajes de entrada será de 2^128, mientras que el de salida será de 2^512 posibles hashes. En ese caso, la función de hashing sería, casi con seguridad, inyectiva: hay tantos más hashes que mensajes que lo esperable es que no exista ninguna colisión. Y, aun así, sigue siendo considerada irreversible. Sigue siendo una OWF. ¿Por qué?

Porque el atacante solo ve el resultado final y nadie conoce un atajo para recorrer el camino al revés. El detalle interesante es que los pasos internos no son irreversibles por sí mismos: las rondas de SHA-256 se pueden deshacer una por una si se conoce el mensaje, y la mezcla interna de SHA-3 también es reversible si se conoce el estado interno completo. Pero el mensaje es justamente lo que el atacante no tiene, y en SHA-256 interviene en todas las rondas. Lo que le queda es un enorme enredo de ecuaciones que nadie sabe resolver mejor que probando entrada por entrada.

Estos son los ingredientes de ese enredo, tomando como ejemplo a SHA-256:

- Compresión: cada bloque de 512 bits del mensaje se mezcla con un estado interno de 256 bits y produce un nuevo estado de 256 bits. Entra más información de la que sale, y esto implica que múltiples patrones de entrada diferentes deben mapearse necesariamente al mismo estado.

- Operaciones lógicas no lineales: las operaciones como la "función de elección (CH)" donde CH(X,Y,Z) = XOR [ AND(X,Y), AND (NOT(X),Z) ] y la "función mayoría (MAJ)" que devuelve el bit que aparece en la mayoría de las tres entradas, MAJ = XOR [ AND(X,Y), AND(X,Z), AND(Y,Z) ] combinan bits de manera no lineal, mezclando la información de tal forma que conocer solo el resultado no permite deducir unívocamente los valores originales de X, Y y Z.

- Aritmética modular: las sumas modulares (por ejemplo a + b (mod 2^32)) descartan el acarreo (carry), que contenía información sobre la magnitud real de la suma. Si solo conocemos el resultado X, existen 2^32 combinaciones de a y b (unas 4.300 millones) que lo producen.

- Rotaciones y desplazamientos de bits: por sí solos se deshacen fácilmente. Pero, combinados con las operaciones anteriores y repetidos ronda tras ronda, hacen que cada bit del hash dependa de todos los bits del mensaje. De ahí sale el efecto avalancha que vimos con “hola” y “Hola”, y por eso no se puede “aislar” la contribución de cada bit individual.

¿Y con un poder computacional infinito? En ese caso sí se podría: alcanzaría con probar todas las entradas posibles hasta dar con la que genera ese hash. El problema es que, aun con entradas de solo 128 bits, hay 2^128 posibilidades. Una computadora que probara un billón (10^12) por segundo necesitaría cerca de 800 millones de veces la edad del universo para recorrerlas todas. La irreversibilidad del hash es, entonces, práctica y no absoluta: no es que el camino de vuelta no exista, sino que no se conoce ninguno que sea transitable.

Tampoco está demostrado que ese atajo no exista. Es más, si alguien demostrara que las funciones de una vía existen, habría demostrado también que P ≠ NP, uno de los [Problemas del Milenio]({{< relref "posts/p-vs-np-y-criptografia" >}}). La confianza en SHA viene de que los criptógrafos llevan décadas buscando ese atajo sin encontrarlo.

En este sentido, la irreversibilidad computacional no se deriva solamente de que el espacio de entrada sea mucho mayor que el espacio de salida, sino del diseño interno del algoritmo, que está pensado específicamente para dificultar al máximo la trazabilidad desde la salida hacia la entrada, incluso aunque no haya colisiones.

## Diferencias fundamentales entre el hashing y el cifrado

Se dice que los algoritmos de cifrado, simétricos (como por ejemplo AES) o asimétricos (como por ejemplo RSA) son funciones reversibles. Dado el texto cifrado y la clave adecuada, se puede recuperar el mensaje original. Sin embargo, esa reversibilidad depende de tener la clave adecuada; sin ella, el proceso es computacionalmente irreversible para cualquier adversario. En el caso de los algoritmos asimétricos como RSA, a estas funciones se las llama “funciones de una vía con trampa” (trapdoor, en inglés): cualquiera puede calcularlas en un sentido con la clave pública, pero solo puede revertirlas quien dispone de cierta información secreta (la clave privada).

Podría pensarse que una función de hashing se parece a un cifrado donde no se proporciona la clave. Pero esa comparación es incorrecta. El hashing no es cifrado con clave oculta; en el hashing, no hay clave, y la irreversibilidad no se debe a una “falta de información para descifrar”, sino a que no existe ninguna llave que habilite el proceso inverso, ni para el atacante ni para quien generó el hash. No es un accidente, es parte del diseño.

En conclusión, una función hash criptográfica es irreversible no solo porque comprime grandes cantidades de información en un espacio pequeño, sino porque está construida para que nadie conozca una forma de volver atrás mejor que probar entrada por entrada. Eso la hace computacionalmente inviable de revertir, incluso en dominios donde la función podría ser inyectiva.
