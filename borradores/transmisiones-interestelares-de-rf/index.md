---
title: "Transmisiones Interestelares de RF"
date: 2020-07-07
categories: 
  - "astronomia"
  - "ciencia"
  - "tecnologia"
  - "telecomunicaciones"
coverImage: "sinal.jpg"
draft: true
---

La propagación e señales de radio frecuencia esta caracterizada por la ecuación de transmisión de Friis.

![](images/image-29.png)

Donde:

- Pr: Potencia recibida (W)
- c: velocidad de la luz: 3E8 (m/s)
- Pt: Potencia transmitida (W)
- At: Área efectiva de la antena transmisora (m2)
- Ar: Área efectiva de la antena receptora (m2)
- f: frecuencia de la señal transmitida (Hz)
- r: radio (distancia) (m)

![](images/image-47.png)

Para entender la deducción de la misma ver: [https://wordpress.com/block-editor/post/divulgando-ciencia.blog/3548](https://wordpress.com/block-editor/post/divulgando-ciencia.blog/3548)

Cuando queremos analizar el alcance de la transmisión la potencia recibida tiene que competir con el ruido térmico. La potencia de ruido térmico se caracteriza por la siguiente ecuación:

![](images/image-48.png)

Donde:

- k: constante de Boltzmann: 1,38E-23 (J/K)
- Ts: temperatura del sistema receptor (K)
- Br: ancho de banda del receptor (Hz)

La ecuación se Friis se puede generalizar para distintos anchos de banda de la siguiente forma:

![](images/image-49.png)

Donde:

- Br: ancho de banda del receptor (Hz)
- Bt: ancho de banda del transmisor (Hz)

La relación señal a ruido de la detección será la potencia de recepción (Pr) divido la potencia de ruido (Pn) para poder ser detectada:

![](images/image-50.png)

Reemplazando:

![](images/image-51.png)

Asumamos que el ancho de banda de transmisión y recepción sea el mismo y llamemoslo simplemente B. De aquí se puede despejar el alcance de la transmisión como:

![](images/image-54.png)

Puede verse que el alcance será:

- directamente proporcional y lineal con la frecuencia: debido al uso de antenas parabólicas cuyas ganancias se incrementan con el cuadrado de la frecuencia. Sin embargo, existe un rango optimo de frecuencias, entre 1 y 10 GHz debido al ruido galáctico y de otras fuentes.
- directamente proporcional aunque no lineal a la potencia transmitida y a las áreas efectivas de las antenas transmisora y receptora, esto es, al tamaño de ellas.
- inversamente proporcional y no lineal a la temperatura del sistema, el ancho de banda usado y la relación señal a ruido que puede discriminar el receptor.

<figure>

![](images/Anotación-2020-07-06-152053-1024x767.jpg)

<figcaption>

Rango ideal de transmisión

</figcaption>

</figure>

Esto implica que para aumentar el alcance puede aumentarse la frecuencia dentro del rango adecuado de 1 a 10 GHz, aumentar la potencia transmitida, aumentar el tamaño de las antenas, disminuir la temperatura del sistema receptor (antena y receptor), disminuir el ancho de banda de transmisión y aplicar técnicas de integración del ruido para mejor la relación señal a ruido.

El área efectiva de una antena parabólica es función de su diámetro y de la eficiencia:

![](images/image-56.png)

Donde:

- A: area efectiva de la antena (m2)
- nA: es la eficiencia de apertura de la antena
- d: diámetro de la antena (m)

Reemplazando en la ecuación del alcance:

![](images/image-58.png)

Y así llegamos a la ecuación final del alcance:

![](images/image-64.png)

Donde:

- r: distancia (m)
- K = una constante 705,28
- nAt y nAr: eficiencia de apertura de la antena transmisora y receptora
- f: frecuencia (Hz)
- dt y dr: diámetro de la antenas transmisora y receptora (m)
- Pt: potencia de transmisión (W)
- SNR: relación señal a ruido requerida para detectar señal
- Ts: temperatura del sistema (K)
- B: ancho de banda de la señal (Hz)

![](images/image-63.png)

Donde:

- c: velocidad de la luz: 3E8 (m/s)
- k: constante de Boltzmann: 1,38E-23 (J/K)

Aplicando esta ecuación podemos estimar:

1. **El alcance de nuestras transmisiones de radio FM/TV de los últimos años**.: estas transmisiones se han hecho en el rango de los MHz, con EIRP de entre 10 y 100 kW omnidireccionalmente y enviando información en un ancho de banda en el orden de los kHz. Podemos ver que con un sistema de detección similar a nuestros mas poderosos radio telescopios usados en SETI, estas señales son literalmente indetectables mucho antes de alcanzar NINGUNA estrella vecina. Nuestros vecinos ET deberían tener una sensibilidad de recepción varios ordenes de magnitud superior para poder detectarlas.
2. **El alcance de nuestros radares militares**: estas transmisiones se han hecho en el rango de los GHz, con EIRP del orden de 1E10 W utilizando antenas parabólicas de alta directividad. Con un sistema de detección similar al nuestro podrían ser detectadas en un rango de hasta 100 años luz de distancia, aproximadamente. Pero estas transmisiones ha diferencia de las anteriores son direccionales por lo que estas distancias no son omnidireccionales. La posibilidad de haber sido recibidas por muchas estrellas en ese rango es mas baja.
3. **El alcance de nuestras transmisiones METI**: estas transmisiones se han hecho en el rango de los GHz, con EIRP en el rango de 1E12 a 2E13 W utilizando antenas parabólicas de 70 m sumamente directivas y apuntando a estrellas especificas en un rango de 100 años luz. Con un sistema de detección similar al nuestro podrían ser detectadas en un rango de hasta algunos miles de años luz de distancia. Al igual que las anteriores, al ser transmisiones sumamente direccionales, la posibilidad de haber sido recibidas por muchas estrellas en ese rango es mas baja.
