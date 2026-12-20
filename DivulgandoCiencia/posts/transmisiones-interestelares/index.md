---
title: "Transmisiones interestelares de RF: ¿hasta dónde pueden detectarnos?"
date: 2026-12-18
categories:
  - "telecomunicaciones"
  - "astrobiologia"
  - "astronomia"
  - "fisica"
coverImage: "sinal.jpg"
---

## ¿Hasta dónde llegan nuestras transmisiones?

Es frecuente leer que, como llevamos más de un siglo utilizando las ondas de radio, nuestras señales han formado una especie de burbuja electromagnética de unos cien años luz de radio. De ahí surge una conclusión tentadora: cualquier civilización extraterrestre situada dentro de esa región podría saber que existimos, e incluso captar viejos programas de radio o televisión.

La primera parte es esencialmente cierta: una señal emitida hace cien años, si se ha propagado libremente, ha recorrido cien años luz. La segunda no se deduce de la primera. **Que una onda llegue a un lugar no significa que un receptor allí pueda detectarla; y detectarla no equivale a recuperar la información que contiene.**

La pregunta puede abordarse desde la ingeniería de telecomunicaciones.

El siguiente articulo es una actualización de uno que hice en el 2020, a la luz de un paper publicado en 2025 por Sofia Z. Sheikh y colaboradores en *The Astronomical Journal*: [*Earth Detecting Earth: At What Distance Could Earth's Constellation of Technosignatures Be Detected with Present-day Technology?*](https://doi.org/10.3847/1538-3881/ada3c7). 

Su ejercicio consiste en imaginar otra Tierra y preguntarse hasta qué distancia podríamos descubrir distintas señales de su actividad tecnológica **con instrumentos de capacidad comparable a los nuestros**. Los resultados permiten poner números al problema y, a la vez, entender sus límites.

## 1. La propagación: la ecuación de Friis

Para un enlace ideal en espacio libre, lejos de las antenas y sin pérdidas adicionales, la ecuación de Friis expresa la potencia recibida como:

$$
P_r=P_tG_tG_r\left(\frac{\lambda}{4\pi r}\right)^2
$$

Aquí, \(P_t\) y \(P_r\) son las potencias transmitida y recibida; \(G_t\) y \(G_r\), las ganancias de las antenas; \(\lambda\), la longitud de onda; y \(r\), la distancia. En términos de la potencia isotrópica radiada equivalente, \(\mathrm{PIRE}=P_tG_t\), puede escribirse también:

$$
P_r=\frac{\mathrm{PIRE}}{4\pi r^2}\,A_r
$$

siendo \(A_r\) el área efectiva de recepción. Esta segunda forma es particularmente intuitiva: el término \(\mathrm{PIRE}/(4\pi r^2)\) es la densidad de potencia que llega al receptor, que capta una fracción proporcional a su superficie efectiva.

Si expresamos ambas ganancias a partir de las áreas efectivas de las antenas, \(G=4\pi A/\lambda^2\), obtenemos:

$$
\boxed{P_r=\frac{P_tA_tA_rf^2}{c^2r^2}}
$$

En esta ecuación, \(f\) es la frecuencia y \(c\) la velocidad de la luz. Se trata de una forma equivalente de Friis, **para antenas de áreas efectivas especificadas**. No debe deducirse que subir la frecuencia siempre aumenta el alcance: si se mantienen constantes las ganancias —o la PIRE— en vez de los diámetros físicos, cambia la dependencia con \(f\).

La consecuencia central no cambia: **la potencia recibida disminuye como \(1/r^2\)**. Multiplicar la distancia por diez reduce la potencia captada cien veces, es decir, 20 dB.

<!-- Figura original opcional: conservar solo si existe el archivo en el sitio. -->
![Geometría de un enlace de radio en espacio libre](images/image-47-1024x439.png)

## 2. El ruido y la sensibilidad del receptor

Una antena recibe la señal buscada junto con ruido e interferencias. Para el ruido térmico equivalente del sistema, en un ancho de banda \(B\):

$$
N=kT_sB
$$

Donde \(k=1{,}380649\times10^{-23}\ \mathrm{J/K}\) es la constante de Boltzmann y \(T_s\) la temperatura equivalente de ruido. La relación señal/ruido, si medimos ambas potencias en el mismo ancho de banda, resulta:

$$
\mathrm{SNR}=\frac{P_r}{kT_sB}
=\frac{P_tA_tA_rf^2}{c^2r^2kT_sB}
$$

Si exigimos una relación señal/ruido \(\gamma\) para cierto tipo de recepción, podemos despejar una distancia de referencia:

$$
\boxed{r=\frac{f}{c}\sqrt{\frac{P_tA_tA_r}{\gamma kT_sB}}}
$$

Esta expresión es útil para entender las variables: aumentar la potencia o el área efectiva mejora el enlace; reducir la temperatura de ruido o el ancho de banda reduce la potencia de ruido captada. **Pero \(\gamma\) no es un umbral universal de detectabilidad**: depende de qué señal buscamos y de cómo la procesa el receptor. Una portadora estrecha, una señal modulada de banda ancha y un pulso de radar requieren procedimientos y criterios diferentes.

### ¿Puede detectarse una señal por debajo del piso de ruido?

Sí. El piso de ruido no es una frontera infranqueable. Un receptor puede buscar una señal conocida o estadísticamente distinguible mediante filtrado, correlación y observaciones prolongadas. Por ejemplo, la densidad espectral de una transmisión puede quedar por debajo de la del ruido y, sin embargo, revelar una componente estrecha al integrar sus mediciones.

Es indispensable precisar **respecto de qué ancho de banda** se afirma que la señal está bajo el ruido. No es lo mismo medirla en 1 Hz que en 1 MHz: el ruido térmico integrado difiere en 60 dB entre ambos casos.

## 3. Las antenas importan: diámetro y directividad

En una antena parabólica, el área efectiva puede aproximarse por:

$$
A_e=\eta_A\frac{\pi D^2}{4}
$$

siendo \(D\) el diámetro y \(\eta_A\) la eficiencia de apertura. Sustituyendo en la expresión anterior:

$$
\boxed{r=\frac{\pi fD_tD_r}{4c}\sqrt{\frac{\eta_t\eta_rP_t}{\gamma kT_sB}}}
$$

Esta ecuación condensa varios factores fundamentales de un enlace entre antenas parabólicas: potencia, diámetros, eficiencia, frecuencia, temperatura y ancho de banda. En particular, si los demás parámetros se mantienen constantes, duplicar uno de los diámetros duplica el alcance calculado, mientras que cuadruplicar la potencia apenas lo duplica.

En el ejemplo idealizado con diámetros constantes, la expresión es proporcional a la frecuencia. Sin embargo, en un sistema real intervienen las pérdidas atmosféricas, la disponibilidad de receptores, la temperatura del cielo, las limitaciones de apuntamiento y el ancho de banda. La región de microondas de unos pocos GHz resulta atractiva para SETI por una combinación de factores, no por una regla absoluta según la cual «cuanto mayor la frecuencia, mejor».

<!-- Ilustración del artículo original, si la carpeta de imágenes sigue disponible. -->
![Región de frecuencias de interés para comunicaciones y búsquedas radioastronómicas](images/Anotación-2020-07-06-152053-1024x767.jpg)

## 4. Integrar durante más tiempo: qué se gana y qué no

Un radiotelescopio no necesita resolver instantáneamente cada bit de una transmisión para advertir la presencia de una portadora artificial. Puede acumular evidencia durante cierto tiempo de observación.

Para una búsqueda radiométrica de una señal estrecha, una forma simplificada de la ecuación del radiómetro es:

$$
\mathrm{SNR}_{\mathrm{det}}\simeq
\frac{S_\nu}{\mathrm{SEFD}}\sqrt{n_{\mathrm{pol}}Bt_{\mathrm{obs}}}
$$

Aquí \(S_\nu\) es la densidad de flujo de la señal en el canal observado, \(\mathrm{SEFD}\) es la densidad de flujo equivalente al ruido del sistema, \(n_{\mathrm{pol}}\) el número de polarizaciones combinadas, \(B\) el ancho de banda efectivo del canal y \(t_{\mathrm{obs}}\) el tiempo de integración. La expresión supone una señal aproximadamente estacionaria y una elección de canal apropiada: para una línea extremadamente estrecha no puede aumentarse \(B\) arbitrariamente sin añadir ruido ajeno a la señal.

La sensibilidad mejora aproximadamente con la raíz cuadrada del tiempo. Como el flujo de una fuente distante cae con \(r^2\), para este **modelo radiométrico** el alcance escala como:

$$
\boxed{r_{\max}\propto t_{\mathrm{obs}}^{1/4}}
$$

Es una mejora real, aunque costosa: para duplicar la distancia de detección hay que multiplicar por 16 el tiempo de observación; para multiplicarla por diez, por 10.000. Además, las señales pueden ser intermitentes, variar de frecuencia debido al movimiento relativo o dejar de ser estables antes de terminar la observación.

Esta dependencia **no es una ley general para toda forma de recepción**. Si conocemos la forma de onda y podemos efectuar integración coherente de amplitud durante el intervalo apropiado, las leyes de escalamiento y las limitaciones relevantes pueden ser distintas.

## 5. ¿Hasta dónde se pueden detectar nuestras emisiones?

El estudio de Sheikh et al. (2025) compara varias *tecnofirmas*: manifestaciones observables de la actividad tecnológica humana. Para radio adopta un criterio de detección \(\mathrm{SNR}_{\mathrm{det}}=5\), observaciones de una hora y una sensibilidad de referencia para **SKA1-Mid** de \(\mathrm{SEFD}=1{,}5\ \mathrm{Jy}\), según la configuración proyectada que consideran los autores. Son **estimaciones bajo hipótesis específicas**, no distancias garantizadas.

| Emisión terrestre estudiada | Distancia máxima estimada |
|---|---:|
| Radar planetario de alta potencia, tipo Arecibo | **12.000 años luz** |
| Enlaces ascendentes de la Deep Space Network (DSN) | **65 años luz** |
| Fuga agregada de emisiones celulares LTE | **4 años luz** |
| Transmisión de radio de una sonda tipo Voyager | **0,97 años luz** |

*Fuente: Sheikh et al. (2025), sección 2 y tabla 2. Las distancias describen detectabilidad, no recuperación de contenidos.*

### Radar planetario: el caso extraordinario

Arecibo podía producir una PIRE aproximada de **20 teravatios**, concentrando su energía en un haz extremadamente estrecho. De allí el impresionante alcance teórico de 12.000 años luz para una señal radioeléctrica de las características consideradas. El estudio emplea condiciones espectrales muy favorables para este caso; en particular, menciona resoluciones del orden de **0,01 Hz** para las emisiones de radar estrechas.

Esto no implica que un receptor situado en cualquier parte de la galaxia pudiera captarnos continuamente. El observador tendría que encontrarse dentro del haz, observar en el momento adecuado y disponer de la sensibilidad necesaria. Tampoco implica que nuestras transmisiones de Arecibo hayan recorrido ya 12.000 años luz: no ha transcurrido tiempo suficiente.

### Comunicaciones con sondas: DSN y Voyager

Las estaciones terrestres de la DSN utilizan antenas de gran directividad. Para el escenario potente elegido en el paper, una transmisión ascendente podría detectarse hasta **65 años luz**. Las señales que parten de una sonda como Voyager son mucho menos intensas y el estudio obtiene **0,97 años luz**, aunque estén diseñadas para permitir una comunicación eficiente con la Tierra a enormes distancias dentro del sistema solar.

La comparación sirve para mostrar que la potencia eléctrica nominal del transmisor no basta: importan la PIRE, la banda ocupada y las condiciones de recepción.

### Telefonía móvil y radiodifusión

Para emisiones agregadas de redes **LTE**, el paper obtiene alrededor de **4 años luz**, utilizando una estimación de potencia de **4 GW** tomada de un estudio previo. Los autores advierten expresamente que esa cifra no equivale a una PIRE agregada rigurosamente calculada: la distribución geográfica, las direcciones de emisión y la suma incoherente de transmisores dificultan mucho el modelo.

Las emisiones de **radio FM y televisión** no reciben en Sheikh et al. una distancia máxima individual comparable. Sabemos que sus potencias radiadas, anchos de banda y diagramas de antena son muy diferentes de los de un radar planetario, pero sería incorrecto atribuirles una cifra de alcance «demostrada por el paper». La conclusión prudente es que **nuestras emisiones cotidianas son bastante menos visibles a grandes distancias que las transmisiones de alta PIRE y espectro estrecho**, no que exista un límite único de unos días luz para todas las radios y televisiones.

Los **radares militares y aeronáuticos** tampoco se calculan como categoría separada. Sheikh et al. señalan que las formas de onda pulsadas y de banda ancha requieren un tratamiento más complejo, y que sus potencias equivalentes quedan en general entre las categorías consideradas. Por eso no corresponde extrapolar directamente los 12.000 años luz de Arecibo a cualquier radar.

## 6. Detectar una señal no es entenderla

Hasta aquí hemos hablado principalmente de **detección**: advertir que existe una emisión, quizá identificarla como artificial por su estrechez espectral o su comportamiento temporal.

**Decodificar** es otra cosa. Para recuperar audio, video o datos digitales hay que obtener una calidad suficiente en la información modulada y resolver problemas de sincronización, formato, modulación y codificación. Encontrar una portadora no significa poder reconstruir el programa de televisión que la acompaña.

La teoría de la información permite expresar la capacidad de un canal ideal con ruido blanco gaussiano mediante:

$$
C=B\log_2\left(1+\frac{S}{N}\right)
$$

Incluso con \(S/N\) negativo en decibelios, la capacidad teórica puede ser positiva. Por ejemplo, para **1 MHz** y una relación señal/ruido de **−20 dB** (\(S/N=0{,}01\)), el límite de Shannon es aproximadamente **14,4 kbit/s**. Eso muestra que es posible comunicar por debajo de la potencia del ruido total, pero también que una tasa de información elevada exige condiciones de enlace mucho más favorables.

En el límite ideal de eficiencia espectral que tiende a cero, la energía mínima por bit satisface:

$$
\left(\frac{E_b}{N_0}\right)_{\min}=\ln 2\approx-1{,}59\ \mathrm{dB}
$$

Este último valor es un límite para **energía por bit sobre densidad de ruido**, no un «piso universal de SNR» del receptor. Reducir la tasa puede facilitar enlaces muy débiles, pero no permite recuperar cantidades arbitrarias de información con una energía por bit arbitrariamente pequeña.

## 7. ¿Podría alguien recibirnos a cien años luz?

Supongamos una civilización que hoy observa la Tierra desde **100 años luz**. La radiación que le llega ahora salió de aquí aproximadamente en **1926**. Por lo tanto, todavía no puede estar recibiendo nuestros enlaces LTE, las emisiones modernas de la DSN ni las transmisiones del radar de Arecibo: esas señales aún no han recorrido la distancia necesaria.

En el futuro, cuando lleguen a esa región del espacio, las emisiones de Arecibo **podrían ser detectables** con receptores comparables a los adoptados en el paper, siempre que el haz coincida con el observador. La DSN, en el escenario calculado, no alcanzaría los 100 años luz; tampoco la fuga agregada de LTE.

¿Y si esa civilización dispusiera de radiotelescopios considerablemente superiores a los nuestros? Es físicamente razonable que pudiera detectar señales más débiles y lejanas. Pero no sabemos qué tecnología tendría, cuánto tiempo dedicaría a observar la Tierra, ni qué señales buscaría. Y aun si descubriera una emisión artificial, **recuperar una conversación, una imagen o un programa completo seguiría siendo un problema de comunicaciones mucho más exigente**.

## 8. Hay otras formas de descubrir una civilización

El trabajo de 2025 no se limita a la radio. Examina, entre otras señales, la contaminación atmosférica, los láseres, las luces urbanas y los artefactos espaciales. En las condiciones favorables del estudio, obtiene **5,7 años luz** para una señal atmosférica de **NO₂** comparable a un máximo histórico terrestre y **5,9 años luz** para ciertos láseres dirigidos con separación angular favorable de su estrella. Las luces de ciudades terrestres, en cambio, tendrían un alcance de solo **0,036 años luz** bajo el escenario instrumental considerado.

Esto introduce una idea importante: la actividad tecnológica puede dejar huellas muy distintas. Una sola observación rara vez sería suficiente para identificar inequívocamente a una civilización; la convergencia entre varias señales independientes podría ser mucho más convincente.

## Conclusiones

Las ondas electromagnéticas que emitimos pueden propagarse por el espacio durante períodos extraordinariamente largos. Pero la conocida «burbuja de radio» terrestre no debe confundirse con una esfera dentro de la cual cualquier observador podría escucharnos.

El alcance depende de la potencia y la directividad del transmisor, la frecuencia, el área efectiva y el ruido del receptor, la estructura de la señal y el tiempo de observación. La ecuación de Friis explica cómo cae la potencia recibida; la teoría de detección y la teoría de la información permiten abordar dos preguntas diferentes: **¿puede alguien advertir la señal?** y **¿puede recuperar lo que dice?**

El estudio de Sheikh y colaboradores aporta una conclusión contundente: con tecnologías de escala terrestre, **ciertos radares planetarios podrían delatarnos a miles de años luz**, mientras que otras emisiones cotidianas serían mucho más difíciles de detectar. Pero esos máximos corresponden a escenarios favorables, y ninguno demuestra que se pueda reconstruir el contenido de nuestras transmisiones a esas distancias.

Por eso, que la humanidad lleve más de un siglo transmitiendo no significa que miles de sistemas estelares hayan podido identificarnos. Y tampoco significa lo contrario: una civilización con receptores mucho mejores que los nuestros podría detectar algunas señales que hoy nos parecen invisibles.

**La pregunta no es solamente hasta dónde llegan nuestras ondas. Es quién podría reconocerlas en el ruido y qué información sería capaz de recuperar.**

## Referencias

1. Sheikh, S. Z., et al. (2025). [*Earth Detecting Earth: At What Distance Could Earth's Constellation of Technosignatures Be Detected with Present-day Technology?*](https://doi.org/10.3847/1538-3881/ada3c7). *The Astronomical Journal*, **169**, 118. Fuente de las distancias comparativas y sus hipótesis de detección.
2. Saide, R. C., et al. (2023). Estudio sobre fuga de emisiones LTE terrestres, citado y discutido por Sheikh et al. (2025), sección 2. Fuente indirecta de la potencia agregada LTE adoptada en ese trabajo.
3. Cocconi, G., & Morrison, P. (1959). [*Searching for Interstellar Communications*](https://doi.org/10.1038/184844a0). *Nature*, **184**, 844–846.
4. Shannon, C. E. (1948). *A Mathematical Theory of Communication*. *Bell System Technical Journal*, **27**, 379–423 y 623–656.
