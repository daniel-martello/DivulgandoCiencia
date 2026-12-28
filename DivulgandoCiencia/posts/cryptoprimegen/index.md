---
title: "CryptoPrimeGen: un generador de números primos criptográficos"
date: 2026-12-27
draft: false
categories:
  - "criptografia-y-seguridad"
  - "matematicas"
  - "tecnologia"
coverImage: "portada.jpg"
menus:
  main:
    name: CryptoPrimeGen
    weight: 4
    params:
      icon: hash
---

CryptoPrimeGen es un programa gratuito que hice para generar números primos criptográficos grandes y para verificar si un número es primo. En esta página te cuento para qué sirve, cómo se usa, qué límites tiene y cómo pedir la descarga.

> [!IMPORTANT] Antes de empezar
> Es un proyecto personal, sin auditoría ni certificación. Sirve para aprender y experimentar. Para generar claves de producción, usá herramientas establecidas como OpenSSL. Más abajo están [todas las limitaciones](#limitaciones).

<p><a class="boton-descarga" href="#licencia-y-descarga">Ir a la descarga</a></p>

## Qué es

La versión actual es la 2.2. Funciona en Windows 10 u 11 de 64 bits. Es un solo ejecutable, no se instala y se usa desde PowerShell, la ventana de comandos de Windows. Está hecho en C, con las bibliotecas GMP y libsodium.

Genera tres tipos de primos:

- **Primos comunes.** Solo se pueden dividir por 1 y por sí mismos.
- **Primos seguros.** Son los que cumplen p = 2q + 1, con q también primo. Se usan, por ejemplo, en Diffie-Hellman, un método para acordar una clave a través de un canal público.
- **Primos de Sophie Germain.** Es la misma relación vista desde el otro lado: q es primo y 2q + 1 también.

Un ejemplo chico: 11 es primo, y 2 × 11 + 1 = 23 también. Entonces 11 es un primo de Sophie Germain y 23 es un primo seguro. «Seguro» es el nombre matemático de esa propiedad, no una garantía de seguridad.

### Un poco de historia

Empecé el programa en 2025 y lo retomé en diciembre de 2026. Me movía hacerlo cada vez más rápido. Al revisarlo encontré fallas, las corregí en la versión 2.1 y rediseñé la búsqueda en la 2.2.

## Para qué sirven los primos grandes

Multiplicar dos primos enormes es fácil para una computadora. Hacer el camino inverso, partir del resultado y descubrir cuáles eran esos dos primos, es muchísimo más difícil. En esa diferencia se apoya RSA, uno de los sistemas clásicos de la criptografía de clave pública. Diffie-Hellman también trabaja con primos grandes, aunque se apoya en otro problema difícil: el logaritmo discreto.

¿Qué tan grandes? Un primo de 2048 bits tiene 617 cifras. No se puede encontrar a mano, y tampoco conviene sacarlo de una lista: para que sirva en criptografía tiene que ser impredecible. Por eso se toman números al azar y se los pone a prueba hasta dar con uno que sea primo.

Si querés profundizar, en el blog hay una entrada sobre [encriptación simétrica y asimétrica]({{< relref "posts/criptografia-simetrica-vs-asimetrica" >}}) y otra sobre [el algoritmo de Shor]({{< relref "posts/algoritmo-de-shor-o-como-las-computadoras" >}}), que explica por qué las computadoras cuánticas amenazan a estos sistemas.

## Cómo usarlo

Antes de ejecutarlo, [comprobá la huella del archivo](#comprobar-la-huella). Después:

1. Extraé todo el ZIP.
2. Abrí la carpeta donde quedó `cpg.exe`, escribí `powershell` en la barra de direcciones y apretá Enter.
3. En la ventana que se abre, probá alguno de estos comandos.

Generar un primo de 2048 bits y guardarlo en `primo1.txt`:

```powershell
.\cpg.exe -b 2048 -o primo1.txt
```

Generar un primo seguro de 2048 bits:

```powershell
.\cpg.exe --safe -b 2048 -o seguro.txt
```

Verificar si un número es primo:

```powershell
.\cpg.exe -c 1000003
```

Ver todas las opciones:

```powershell
.\cpg.exe -h
```

> [!WARNING] Cuidado con el nombre del archivo
> Si el archivo de salida ya existe, el programa lo reemplaza sin preguntar. Usá un nombre distinto para cada primo que quieras conservar.

## Cuánto mejoró

El cambio principal de la 2.2 está en cómo se reparten el trabajo los hilos, que son las tareas que el procesador hace en paralelo. Antes, mientras un hilo confirmaba un primo, los demás seguían confirmando otros que después se descartaban. Ahora, cuando aparece un buen candidato, todos los hilos colaboran para confirmarlo.

Estos son los tiempos (en segundos) por primo, en promedio:

| Bits |  v2.1 |  v2.2 | Mejora aproximada |
| ---: | ----: | ----: | ----------------: |
| 1024 | 0,660 | 0,046 |          14 veces |
| 2048 | 0,856 | 0,108 |           8 veces |
| 4096 | 5,579 | 0,755 |           7 veces |

Estos tiempos fueron medidos en una notebook con Ryzen 7 7745HX, en Windows y con 8 hilos: 5 primos por tamaño con la v2.1 y 10 con la v2.2. Son pocas muestras y el tiempo depende del azar, así que los valores son orientativos. En 1024 bits, un solo primo lento de la v2.1 agranda la mejora.

Los primos seguros cuestan más, porque hay que encontrar dos primos relacionados. En otra prueba, en Linux (WSL) con 4 hilos, generé cinco primos seguros de 2048 bits: cada uno tardó entre 1 y 5 segundos, con una media de 2,93.

### Cómo lo probé

El programa pasó 303 tests en Linux y 39 en Windows. Además, verifiqué con OpenSSL cientos de primos generados y lo probé en dos PC con Windows.

## Limitaciones

- **No está auditado ni certificado.** Es un proyecto personal.
- **El resultado es «probablemente primo».** Los tests que usa son probabilísticos: no son una demostración matemática.
- **Entrega primos, no claves.** Para claves de producción, usá herramientas establecidas como OpenSSL.
- **El primo se guarda sin cifrar.** En Windows el archivo queda accesible solo para tu usuario, aunque un administrador de la computadora también puede acceder.
- **No tiene firma digital.** Windows puede mostrar un aviso al abrirlo. Por eso conviene comprobar la huella antes de ejecutarlo.

## Licencia y descarga

CryptoPrimeGen es gratis para usar y para compartir, siempre con el ZIP completo y sin modificar. Se entrega sin garantía.

Incluye GMP (LGPL 3). Su código fuente y las instrucciones para reemplazarla vienen en el ZIP. También incluye libsodium (ISC) y otras bibliotecas, con sus licencias en el mismo ZIP.

### Pedir la descarga

El archivo está en Google Drive y hace falta una cuenta de Google para pedirlo. Apruebo cada pedido personalmente, así que el acceso no es inmediato. Voy a ver tu dirección de mail y la uso solo para avisarte cuando haya versiones nuevas.

<p><a class="boton-descarga" href="https://drive.google.com/file/d/1pCRw3HC-zdwgB-wHk5BHVepjrR8GvDXu/view?usp=sharing" target="_blank" rel="noopener">Pedir acceso</a></p>

### Comprobar la huella

La huella SHA-256 es un código que se calcula a partir del contenido de un archivo. Si el archivo cambia, aunque sea un poco, la huella cambia. Sirve para saber si lo que descargaste es exactamente lo que publiqué.

1. Abrí la carpeta donde descargaste el ZIP, escribí `powershell` en la barra de direcciones y apretá Enter.
2. Ejecutá este comando:

```powershell
Get-FileHash CryptoPrimeGen-2.2-Windows.zip
```

3. Compará el resultado con esta huella. No importa si las letras aparecen en mayúsculas o minúsculas:

```text
0457b6b7b135d57ab92c0630981aa5312d43523588076d0a4683b2b08f6f21d3
```

Si no coincide, no ejecutes el programa. Borrá el archivo, descargalo de nuevo y, si sigue sin coincidir, [escribime]({{< relref "contact-us" >}}).
