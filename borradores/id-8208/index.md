---
title: "DeepSeek-R1: Una propuesta para mejorar el  Razonamiento para Modelos de Lenguaje mediante el Aprendizaje por Refuerzo puro"
categories: 
  - "ciencia"
draft: true
---

En los últimos años, los modelos de lenguaje han avanzado significativamente en tareas de generación de texto, pero aún enfrentan desafíos en **razonamiento matemático, programación y lógica estructurada**. **DeepSeek-R1** es un modelo de inteligencia artificial diseñado específicamente para abordar estos desafíos y lo hace mediante **aprendizaje por refuerzo (RL)** puro.

DeepSeek se presenta en 2 versiones principales:

- **DeepSeek-R1-Zero**: Entrenado exclusivamente con **RL**, sin ajuste previo con datos etiquetados (**aprendizaje supervisado**)

- **DeepSeek-R1**: Una versión mejorada que combina **RL con una fase inicial supervisada** para mejorar la claridad y precisión de las respuestas.

El objetivo de DeepSeek-R1 es demostrar que el **aprendizaje por refuerzo puro** puede desarrollar habilidades de razonamiento complejo en modelos de lenguaje, superando los enfoques tradicionales que dependen en gran medida de datos supervisados.

### DeepSeek-R1-Zero: Aprendizaje por Refuerzo sin Supervisión

El entrenamiento de DeepSeek-R1-Zero se realizó sin datos supervisados previos, utilizando un enfoque innovador basado en **Group Relative Policy Optimization (GRPO)**, un método que optimiza el modelo sin necesidad de una red crítica adicional.

#### **Resultados Clave:**

- Se observó una mejora significativa en tareas matemáticas y lógicas. Por ejemplo, en el **benchmark AIME 2024**, el modelo pasó de un rendimiento del **15.6% al 71%** después de miles de iteraciones de RL.

- Emergieron comportamientos **autónomos no programados**, como **auto-verificación y reflexión iterativa**.

Sin embargo, también se identificaron problemas como:

- **Legibilidad deficiente** en las respuestas.

- **Mezcla de idiomas** en algunas salidas.

- **Dificultad para generar respuestas estructuradas y comprensibles**.

### DeepSeek-R1: Incorporación de Datos Iniciales y Refinamiento

Para corregir estos problemas, se introdujo una versión refinada del modelo que incluye:

1. **Datos de "arranque en frío"**: Selección de ejemplos bien estructurados para proporcionar una base inicial.

3. **Optimización con RL**: Refinamiento del modelo mediante **muestreo y refuerzo** para priorizar respuestas correctas y comprensibles.

5. **Ajuste Supervisado (SFT)**: Inclusión de datos adicionales sobre tareas generales (QA factual, escritura, autoevaluación).

7. **Segunda etapa de RL**: Refinamiento final basado en un sistema de recompensas que incentiva la coherencia y utilidad de las respuestas.

Tras este proceso, **DeepSeek-R1 logró un rendimiento comparable al de OpenAI-o1-1217 en tareas de razonamiento**.

## **Destilación: Reducción del Tamaño sin Sacrificio de Rendimiento**

Para hacer el modelo más accesible, se exploró la posibilidad de **reducir su escala sin afectar sus capacidades de razonamiento**. Se destiló el conocimiento de DeepSeek-R1 (de 671B de parámetros) en versiones más compactas (de 1.5B, 7B, 8B, 14B, 32B y 70B parámetros), obteniendo los siguientes resultados:

- **DeepSeek-R1-Distill-Qwen-7B** superó modelos cuatro veces más grandes.

- **DeepSeek-R1-Distill-Qwen-32B** alcanzó **72.6% en AIME 2024 y 94.3% en MATH-500**, estableciendo un nuevo estándar en modelos de razonamiento abiertos.

Se encontró que la destilación es **más eficiente que entrenar modelos pequeños con RL desde cero**, ya que ahorra recursos computacionales sin perder precisión.

## **Limitaciones y Futuras Mejoras**

A pesar de su éxito, DeepSeek-R1 aún enfrenta desafíos:

- **Compatibilidad con múltiples idiomas**: Actualmente, tiende a mezclar inglés y chino.

- **Sensibilidad a los "prompts"**: Funciona mejor en configuraciones _zero-shot_ que en _few-shot_.

- **Ingeniería de software**: Su rendimiento en programación aplicada no supera al de OpenAI-o1-1217.

- **Generalización**: No es tan efectivo en tareas fuera del razonamiento lógico y matemático.

Los planes futuros incluyen **mejorar la arquitectura del modelo** para ampliar su aplicabilidad.

## **Conclusión**

DeepSeek-R1 representa un **avance significativo en modelos de lenguaje con capacidades de razonamiento**. Su combinación de **aprendizaje por refuerzo y destilación** ha permitido desarrollar un sistema comparable a los modelos más avanzados de OpenAI, pero con la ventaja de ser de **código abierto**.

A medida que evolucione, podría consolidarse como una herramienta clave en el desarrollo de inteligencia artificial, permitiendo aplicaciones más avanzadas en ciencia, tecnología y educación.

**DeepSeek-R1 no es solo un modelo de lenguaje, sino un paso hacia una IA con razonamiento autónomo y accesible para la comunidad global.**
