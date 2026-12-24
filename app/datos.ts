export type IntensidadKey = "minima" | "normal" | "fuerte";
export type DiaSemana = "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes" | "Sábado";
export type MetodoKey = "cincoBloques" | "visual" | "audioFeynman";
export type NivelEducativo = "Secundaria" | "Preparatoria";

export interface IntensidadConfig {
  id: IntensidadKey;
  nombre: string;
  diasEstudio: number;
  diasRepaso: number;
  descripcion: string;
}

export const INTENSIDADES: Record<IntensidadKey, IntensidadConfig> = {
  minima: {
    id: "minima",
    nombre: "Intensidad Mínima",
    diasEstudio: 3,
    diasRepaso: 1,
    descripcion: "3 días de estudio + 1 día de repaso semanal.",
  },
  normal: {
    id: "normal",
    nombre: "Intensidad Normal",
    diasEstudio: 4,
    diasRepaso: 1,
    descripcion: "4 días de estudio + 1 día de repaso semanal.",
  },
  fuerte: {
    id: "fuerte",
    nombre: "Intensidad Fuerte",
    diasEstudio: 5,
    diasRepaso: 1,
    descripcion: "5 días de estudio + 1 día de repaso semanal.",
  },
};

export const DIAS_DISPONIBLES: DiaSemana[] = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

export const METODOS_APRENDIZAJE: Record<
  MetodoKey,
  { id: MetodoKey; titulo: string; subtitulo: string }
> = {
  cincoBloques: {
    id: "cincoBloques",
    titulo: "Modo de 5 Bloques",
    subtitulo: "Video flash, regla de oro, ejemplo por capas, ejercicio puente y práctica.",
  },
  visual: {
    id: "visual",
    titulo: "Modo Visual",
    subtitulo: "Micro-video ilustrado, ejercicios con IA, corrección por colores y podcast 30s.",
  },
  audioFeynman: {
    id: "audioFeynman",
    titulo: "Modo Audio + Feynman",
    subtitulo: "Audio-cápsula de 1 min, palabras clave y explicación con tus propias palabras.",
  },
};

export interface PreguntaTest {
  pregunta: string;
  representacionVisual?: string;
  opciones: string[];
  correcta: number;
  explicacionError: string;
}

export interface TemaCurso {
  id: string;
  nivel: NivelEducativo;
  titulo: string;
  reglaDeOro: string;
  tipsRapidos: string[];
  ejemploCapas: {
    datos: string;
    formula: string;
    sustitucion: string;
    resultado: string;
    notaPorQue: string;
  };
  ejercicioPuente: {
    enunciado: string;
    pasosPrevios: string;
    preguntaUltimoPaso: string;
    respuestaCorrecta: string;
    pista: string;
  };
  practicaDirecta: {
    enunciado: string;
    pista: string;
    respuesta: string;
  }[];
  palabrasClaveAudio: string[];
  guionPodcast30s: string;
  palabrasPermitidasIA: string[];
  respuestasIA: Record<string, string>;
  testInicial: PreguntaTest[];
  testRepaso: PreguntaTest[];
}

export interface MateriaCurso {
  id: string;
  nombre: string;
  descripcion: string;
  temas: TemaCurso[];
}
export const MATERIAS: MateriaCurso[] = [
  {
    id: "matematicas",
    nombre: "Matemáticas",
    descripcion: "Desde operaciones base y álgebra de secundaria hasta funciones de prepa.",
    temas: [
      {
        id: "jerarquia-operaciones",
        nivel: "Secundaria",
        titulo: "Jerarquía de Operaciones",
        reglaDeOro: "1° Paréntesis ( )  →  2° Potencias/Raíces  →  3° Multiplicación/División  →  4° Suma/Resta.",
        tipsRapidos: [
          "Cuando hay operaciones del mismo nivel, resuelve siempre de izquierda a derecha.",
          "Nunca sumes antes de multiplicar si no hay un paréntesis que lo indique.",
        ],
        ejemploCapas: {
          datos: "Expresión: 4 + 3 × (6 - 2)",
          formula: "Paréntesis → Multiplicación → Suma",
          sustitucion: "4 + 3 × 4  →  4 + 12",
          resultado: "16",
          notaPorQue: "Primero resolvimos (6 - 2) = 4, luego multiplicamos 3 × 4 = 12 y al final sumamos 4.",
        },
        ejercicioPuente: {
          enunciado: "Calcula: 10 + 2 × (5 - 3)",
          pasosPrevios: "Paso 1 (Paréntesis): 10 + 2 × 2  →  Paso 2 (Multiplicación): 10 + 4",
          preguntaUltimoPaso: "¿Cuál es el resultado final al sumar 10 + 4?",
          respuestaCorrecta: "14",
          pista: "Solo suma los dos números que quedaron al final (10 + 4).",
        },
        practicaDirecta: [
          {
            enunciado: "Resuelve: 5 + 4 × 3",
            pista: "Multiplica primero 4 × 3 (da 12) y luego súmale 5.",
            respuesta: "17",
          },
          {
            enunciado: "Vida real: Compras 2 jugos de $15 y un sándwich de $25. Plantea 25 + 2 × 15. ¿Cuánto pagas en total?",
            pista: "Multiplica 2 × 15 = 30 y súmale los 25 del sándwich.",
            respuesta: "55",
          },
        ],
        palabrasClaveAudio: ["Orden estricto", "Paréntesis primero", "Izquierda a derecha"],
        guionPodcast30s:
          "En 30 segundos: en matemáticas no se resuelve todo en el orden en que aparece. Primero abre los paréntesis, luego haz potencias, después multiplicaciones y divisiones, y deja las sumas y restas para el final.",
        palabrasPermitidasIA: ["jerarquia", "orden", "parentesis", "multiplicacion", "suma", "resta", "division", "operacion"],
        respuestasIA: {
          parentesis: "Los paréntesis siempre tienen el primer lugar: resuelve lo que está adentro antes de tocar lo de afuera.",
          multiplicacion: "La multiplicación y la división siempre se hacen antes que las sumas y las restas.",
          default: "Sigue el orden: 1. Paréntesis, 2. Potencias, 3. Multiplicación/División, 4. Suma/Resta.",
        },
        testInicial: [
          {
            pregunta: "En la operación 2 + 5 × 3, ¿qué se resuelve primero?",
            representacionVisual: "[  2  +  ( 5 × 3 )  ]",
            opciones: ["La suma (2 + 5)", "La multiplicación (5 × 3)", "Da igual el orden"],
            correcta: 1,
            explicacionError: "Por jerarquía de operaciones, la multiplicación siempre va antes que la suma.",
          },
          {
            pregunta: "¿Qué signo tiene mayor prioridad en una operación combinada?",
            representacionVisual: "[  ( ... )   vs   +   vs   ×  ]",
            opciones: ["La resta", "Los paréntesis", "La suma"],
            correcta: 1,
            explicacionError: "Los paréntesis siempre se resuelven primero que cualquier otra operación.",
          },
        ],
        testRepaso: [
          {
            pregunta: "¿Cuál es el resultado de 3 × (4 + 2)?",
            representacionVisual: "[  3  ×  ( 4 + 2 )  =  ?  ]",
            opciones: ["14", "18", "24"],
            correcta: 1,
            explicacionError: "Primero sumas lo del paréntesis (4 + 2 = 6) y luego multiplicas 3 × 6 = 18.",
          },
          {
            pregunta: "Resuelve: 20 - 12 ÷ 4",
            representacionVisual: "[  20  -  ( 12 ÷ 4 )  =  ?  ]",
            opciones: ["2", "17", "8"],
            correcta: 1,
            explicacionError: "Primero divide 12 ÷ 4 = 3, y después resta 20 - 3 = 17.",
          },
        ],
      },
      {
        id: "ecuaciones-lineales",
        nivel: "Preparatoria",
        titulo: "Ecuaciones de Primer Grado",
        reglaDeOro: "ax + b = c  →  Lo que suma pasa restando; lo que multiplica pasa dividiendo.",
        tipsRapidos: [
          "Siempre mantén el signo igual (=) alineado paso a paso.",
          "Comprueba tu resultado sustituyendo el valor de x en la ecuación original.",
        ],
        ejemploCapas: {
          datos: "Ecuación: 3x + 4 = 19",
          formula: "ax + b = c  →  x = (c - b) / a",
          sustitucion: "3x = 19 - 4  →  3x = 15  →  x = 15 / 3",
          resultado: "x = 5",
          notaPorQue: "Pasamos el 4 restando porque estaba sumando, y luego el 3 dividiendo porque multiplicaba a x.",
        },
        ejercicioPuente: {
          enunciado: "Resuelve: 2x + 6 = 14",
          pasosPrevios: "Paso 1: 2x = 14 - 6  →  Paso 2: 2x = 8",
          preguntaUltimoPaso: "¿Cuál es el valor final de x al dividir 8 entre 2?",
          respuestaCorrecta: "4",
          pista: "Divide el número de la derecha (8) entre el número que acompaña a la x (2).",
        },
        practicaDirecta: [
          {
            enunciado: "Calcula x en: 4x - 8 = 12",
            pista: "Primero pasa el -8 sumando al 12 (te dará 20) y luego divide entre 4.",
            respuesta: "5",
          },
          {
            enunciado: "Vida real: Pagaste $150 en total por 3 cuadernos iguales y una pluma de $30. ¿Cuánto costó cada cuaderno (x)?",
            pista: "Plantea 3x + 30 = 150. Resta 30 y divide entre 3.",
            respuesta: "40",
          },
        ],
        palabrasClaveAudio: ["Incógnita (x)", "Operación inversa", "Despeje ordenado"],
        guionPodcast30s:
          "En 30 segundos: despejar x es como abrir una caja fuerte al revés. Primero quita lo que suma o resta lejos de la x usando su operación contraria, y al final divide entre el número pegado a la x.",
        palabrasPermitidasIA: ["ecuacion", "despejar", "x", "sumar", "restar", "dividir", "multiplicar", "formula", "paso", "ejemplo"],
        respuestasIA: {
          despejar: "Para despejar x, deja la letra sola de un lado pasando los números al otro lado con la operación contraria.",
          formula: "La estructura base es ax + b = c. Primero pasas b al otro lado y al final divides entre a.",
          default: "En ecuaciones de primer grado, recuerda ir de afuera hacia adentro: primero sumas/restas y al último multiplicaciones/divisiones.",
        },
        testInicial: [
          {
            pregunta: "¿Qué operación es la inversa de multiplicar?",
            representacionVisual: "[  a · x = b   →   x = b ? a  ]",
            opciones: ["Sumar", "Dividir", "Restar"],
            correcta: 1,
            explicacionError: "La operación contraria a multiplicar es dividir. Por eso si 2 multiplica a x, pasa dividiendo.",
          },
          {
            pregunta: "Si x + 7 = 10, ¿qué número debes pasar al otro lado?",
            representacionVisual: "[  x  +  7  =  10  ]",
            opciones: ["El 7 restando", "El 10 sumando", "La x dividiendo"],
            correcta: 0,
            explicacionError: "Como el 7 está sumando a la x, debe pasar al lado derecho con signo contrario, es decir, restando (10 - 7).",
          },
        ],
        testRepaso: [
          {
            pregunta: "Resuelve la ecuación: 5x - 5 = 20",
            representacionVisual: "[  5x - 5 = 20   →   5x = ?  ]",
            opciones: ["x = 3", "x = 5", "x = 15"],
            correcta: 1,
            explicacionError: "Primero pasa el -5 sumando: 20 + 5 = 25. Luego divide 25 entre 5, lo que da x = 5.",
          },
          {
            pregunta: "En 3x + 2 = 11, ¿qué se mueve primero?",
            representacionVisual: "[  (3 · x)  +  2  =  11  ]",
            opciones: ["El 3 dividiendo", "El 2 restando", "El 11 sumando"],
            correcta: 1,
            explicacionError: "Siempre movemos primero lo que está más lejos de la x (el +2 pasa restando antes de dividir entre 3).",
          },
        ],
      },
    ],
  },
  {
    id: "fisica",
    nombre: "Física",
    descripcion: "Desde estados de la materia en secundaria hasta movimiento y fuerzas en prepa.",
    temas: [
      {
        id: "estados-materia",
        nivel: "Secundaria",
        titulo: "Estados de Agregación de la Materia",
        reglaDeOro: "Sólido (forma fija)  •  Líquido (fluye y toma forma del recipiente)  •  Gas (expande y ocupa todo el espacio).",
        tipsRapidos: [
          "Al aumentar la temperatura, las partículas se mueven más rápido y se separan.",
          "El paso de sólido a líquido se llama fusión; de líquido a gas, vaporización.",
        ],
        ejemploCapas: {
          datos: "Cubo de hielo (agua sólida a 0 °C) recibe calor",
          formula: "Sólido + Calor → Líquido (Fusión)",
          sustitucion: "Partículas vibrando juntas → Partículas deslizándose",
          resultado: "Agua líquida",
          notaPorQue: "El calor rompe la rigidez entre moléculas permitiendo que fluyan sin cambiar de sustancia.",
        },
        ejercicioPuente: {
          enunciado: "Calientas agua líquida en una olla hasta que empieza a hervir y salir vapor.",
          pasosPrevios: "Estado inicial: Líquido  →  Acción: Aumento de temperatura",
          preguntaUltimoPaso: "¿A qué estado de agregación pasó el agua?",
          respuestaCorrecta: "gaseoso",
          pista: "Es el estado donde las partículas están muy separadas y flotan en el aire (gas o gaseoso).",
        },
        practicaDirecta: [
          {
            enunciado: "¿En qué estado las partículas están muy juntas y ordenadas manteniendo forma propia?",
            pista: "Piensa en una piedra o un cubo de hielo.",
            respuesta: "solido",
          },
          {
            enunciado: "Vida real: Cuando dejas un vaso con hielo al sol y se derrite, ¿cómo se llama ese cambio de estado?",
            pista: "Empieza con F: F_sión.",
            respuesta: "fusion",
          },
        ],
        palabrasClaveAudio: ["Sólido, líquido y gas", "Movimiento de partículas", "Cambios por temperatura"],
        guionPodcast30s:
          "En 30 segundos: todo lo que te rodea está en sólido, líquido o gas según qué tan juntas estén sus partículas. Si das calor, las partículas se agitan y se separan; si enfrías, se acercan y se quedan quietas.",
        palabrasPermitidasIA: ["solido", "liquido", "gas", "gaseoso", "fusion", "materia", "estado", "calor", "particulas"],
        respuestasIA: {
          fusion: "La fusión es el cambio de estado sólido a líquido cuando aumenta la temperatura, como cuando se derrite un hielo.",
          gas: "En el estado gaseoso las partículas tienen mucha energía, están muy separadas y ocupan todo el recipiente.",
          default: "Recuerda: Sólido tiene forma propia, Líquido se adapta al envase y Gas se expande por todo el espacio.",
        },
        testInicial: [
          {
            pregunta: "¿Qué estado de la materia tiene forma y volumen definidos?",
            representacionVisual: "[  ● ● ●  ]  (Partículas fijas y juntas)",
            opciones: ["Gaseoso", "Sólido", "Líquido"],
            correcta: 1,
            explicacionError: "El estado sólido mantiene sus partículas unidas en posiciones fijas, por eso conserva su forma.",
          },
          {
            pregunta: "¿Qué ocurre con las partículas cuando calentamos un material?",
            representacionVisual: "[  Calor 🔥  →  Partículas se mueven ___  ]",
            opciones: ["Se detienen por completo", "Se mueven más rápido", "Desaparecen"],
            correcta: 1,
            explicacionError: "El calor aporta energía cinética, haciendo que las partículas vibren y se muevan con mayor rapidez.",
          },
        ],
        testRepaso: [
          {
            pregunta: "¿Cómo se llama el paso de líquido a gas al hervir agua?",
            representacionVisual: "[  Líquido 💧  +  Calor  →  Vapor ☁️  ]",
            opciones: ["Solidificación", "Vaporización", "Condensación"],
            correcta: 1,
            explicacionError: "El paso de líquido a gas se denomina vaporización o ebullición.",
          },
          {
            pregunta: "¿Qué estado toma la forma del recipiente que lo contiene pero mantiene su volumen?",
            representacionVisual: "[  Vaso  ≈≈≈  ]",
            opciones: ["Líquido", "Sólido", "Plasma"],
            correcta: 0,
            explicacionError: "Los líquidos fluyen para adaptarse al recipiente sin cambiar su volumen.",
          },
        ],
      },
      {
        id: "mru",
        nivel: "Preparatoria",
        titulo: "Movimiento Rectilíneo Uniforme (MRU)",
        reglaDeOro: "v = d / t  →  Velocidad es igual a distancia dividida entre tiempo (velocidad constante).",
        tipsRapidos: [
          "Verifica que la distancia esté en metros (m) y el tiempo en segundos (s).",
          "En el MRU la aceleración siempre vale cero.",
        ],
        ejemploCapas: {
          datos: "Distancia (d) = 120 m  |  Tiempo (t) = 6 s",
          formula: "v = d / t",
          sustitucion: "v = 120 m / 6 s",
          resultado: "v = 20 m/s",
          notaPorQue: "Dividimos directamente distancia entre tiempo porque la velocidad no cambia en todo el recorrido.",
        },
        ejercicioPuente: {
          enunciado: "Un ciclista avanza 90 metros en 10 segundos a velocidad constante.",
          pasosPrevios: "Datos: d = 90 m, t = 10 s  →  Fórmula: v = 90 / 10",
          preguntaUltimoPaso: "¿Cuál es la velocidad del ciclista en m/s?",
          respuestaCorrecta: "9",
          pista: "Divide 90 metros entre los 10 segundos.",
        },
        practicaDirecta: [
          {
            enunciado: "Calcula la velocidad de un tren que recorre 300 metros en 15 segundos.",
            pista: "Usa v = d / t dividiendo 300 entre 15.",
            respuesta: "20",
          },
          {
            enunciado: "Vida real: Si caminas a 2 m/s durante 50 segundos, ¿cuántos metros avanzaste (d = v · t)?",
            pista: "Multiplica tu velocidad (2) por el tiempo (50).",
            respuesta: "100",
          },
        ],
        palabrasClaveAudio: ["Velocidad constante", "Línea recta", "Cero aceleración"],
        guionPodcast30s:
          "En 30 segundos: el MRU ocurre cuando viajas en línea recta sin frenar ni acelerar. Para saber tu velocidad, solo divide los metros que avanzaste entre los segundos que tardaste.",
        palabrasPermitidasIA: ["velocidad", "distancia", "tiempo", "mru", "metros", "segundos", "formula", "aceleracion"],
        respuestasIA: {
          formula: "La fórmula principal del MRU es v = d / t (velocidad = distancia entre tiempo).",
          aceleracion: "En el MRU la aceleración es 0 porque la velocidad se mantiene exactamente igual todo el tiempo.",
          default: "Recuerda revisar tus unidades en MRU: distancia en metros (m), tiempo en segundos (s) y velocidad en m/s.",
        },
        testInicial: [
          {
            pregunta: "¿Qué significa que un movimiento sea 'Uniforme'?",
            representacionVisual: "[  t=1s (5m)  →  t=2s (10m)  →  t=3s (15m)  ]",
            opciones: ["Que cambia de dirección", "Que su velocidad es constante", "Que va frenando"],
            correcta: 1,
            explicacionError: "Uniforme significa que recorre distancias iguales en tiempos iguales, manteniendo su velocidad constante.",
          },
          {
            pregunta: "En la fórmula v = d / t, ¿qué representa la letra 'd'?",
            representacionVisual: "[  Inicio  |------- d -------|  Meta  ]",
            opciones: ["Densidad", "Distancia", "Dirección"],
            correcta: 1,
            explicacionError: "La letra 'd' representa la distancia recorrida por el objeto, medida generalmente en metros.",
          },
        ],
        testRepaso: [
          {
            pregunta: "Un auto recorre 80 metros en 4 segundos en línea recta. ¿Cuál es su velocidad?",
            representacionVisual: "[  d = 80 m   |   t = 4 s   |   v = ?  ]",
            opciones: ["20 m/s", "320 m/s", "76 m/s"],
            correcta: 0,
            explicacionError: "Aplicando v = d / t, dividimos 80 metros entre 4 segundos y obtenemos 20 m/s.",
          },
          {
            pregunta: "¿Cuánto vale la aceleración en un MRU?",
            representacionVisual: "[  v inicial = 10 m/s   →   v final = 10 m/s  ]",
            opciones: ["10 m/s²", "0 m/s²", "1 m/s²"],
            correcta: 1,
            explicacionError: "Como la velocidad no aumenta ni disminuye, no hay cambio de velocidad y la aceleración es 0 m/s².",
          },
        ],
      },
    ],
  },
  {
    id: "quimica",
    nombre: "Química",
    descripcion: "Desde mezclas y estructura atómica en secundaria hasta enlaces en prepa.",
    temas: [
      {
        id: "mezclas-puras",
        nivel: "Secundaria",
        titulo: "Mezclas Homogéneas y Heterogéneas",
        reglaDeOro: "Homogénea = 1 sola fase (no se distinguen sus partes)  •  Heterogénea = 2 o más fases visibles.",
        tipsRapidos: [
          "Las mezclas homogéneas también se llaman disoluciones (ej. agua con sal disuelta).",
          "Si puedes ver los ingredientes a simple vista, es heterogénea.",
        ],
        ejemploCapas: {
          datos: "Vaso con agua + 1 cucharada de azúcar bien disuelta",
          formula: "Aspecto uniforme → Mezcla Homogénea",
          sustitucion: "Agua (disolvente) + Azúcar (soluto) = 1 sola fase transparente",
          resultado: "Mezcla Homogénea",
          notaPorQue: "Al disolverse por completo, no podemos distinguir dónde está el azúcar y dónde el agua.",
        },
        ejercicioPuente: {
          enunciado: "Mezclas agua con aceite en un vaso transparente y notas que el aceite flota arriba.",
          pasosPrevios: "Observación: Se distinguen 2 capas separadas",
          preguntaUltimoPaso: "¿Qué tipo de mezcla es (homogénea o heterogénea)?",
          respuestaCorrecta: "heterogenea",
          pista: "Como se ven sus dos componentes separados a simple vista, empieza con 'hetero...'.",
        },
        practicaDirecta: [
          {
            enunciado: "Una ensalada de frutas donde ves fresa, plátano y manzana es una mezcla...",
            pista: "Se distinguen todos sus ingredientes a simple vista.",
            respuesta: "heterogenea",
          },
          {
            enunciado: "Vida real: El aire limpio que respiramos (nitrógeno y oxígeno mezclados sin verse) es una mezcla...",
            pista: "Tiene una sola fase uniforme.",
            respuesta: "homogenea",
          },
        ],
        palabrasClaveAudio: ["Una fase vs varias fases", "Disolución", "Componentes visibles"],
        guionPodcast30s:
          "En 30 segundos: mira tu bebida. Si todo se ve del mismo color y textura sin grumos, como agua con limón colada, es homogénea. Si ves capas o pedazos flotando, como agua con aceite o cereal con leche, es heterogénea.",
        palabrasPermitidasIA: ["mezcla", "homogenea", "heterogenea", "fase", "disolucion", "agua", "aceite"],
        respuestasIA: {
          homogenea: "Una mezcla homogénea tiene una apariencia totalmente uniforme; no puedes ver sus componentes por separado.",
          heterogenea: "En una mezcla heterogénea se distinguen dos o más fases o ingredientes a simple vista.",
          default: "Fíjate si se ven las partes por separado: si se ven, es heterogénea; si todo luce uniforme, es homogénea.",
        },
        testInicial: [
          {
            pregunta: "¿Cuál de estas opciones es una mezcla heterogénea?",
            representacionVisual: "[  Capa 1: Aceite  /  Capa 2: Agua  ]",
            opciones: ["Agua con sal disuelta", "Agua con aceite", "Aire limpio"],
            correcta: 1,
            explicacionError: "El agua y el aceite no se mezclan y forman dos capas visibles, por lo que es heterogénea.",
          },
          {
            pregunta: "¿Cómo se le llama también a una mezcla homogénea líquida?",
            representacionVisual: "[  Soluto + Disolvente = ?  ]",
            opciones: ["Disolución", "Elemento puro", "Compuesto"],
            correcta: 0,
            explicacionError: "A las mezclas homogéneas formadas por un soluto y un disolvente se les llama disoluciones.",
          },
        ],
        testRepaso: [
          {
            pregunta: "Si disuelves por completo una cucharada de café soluble en agua caliente, obtienes una mezcla...",
            representacionVisual: "[  Taza uniforme sin grumos  ]",
            opciones: ["Heterogénea", "Homogénea", "Sustancia pura"],
            correcta: 1,
            explicacionError: "Al integrarse por completo en una sola fase uniforme, es una mezcla homogénea.",
          },
          {
            pregunta: "¿Cuál es la característica principal de una mezcla heterogénea?",
            representacionVisual: "[  ▲  ●  ■  ] (Partes distinguibles)",
            opciones: ["Sus componentes se distinguen a simple vista", "Solo tiene un tipo de átomo", "Siempre es un gas"],
            correcta: 0,
            explicacionError: "En las mezclas heterogéneas sus componentes no están distribuidos de forma uniforme y se distinguen.",
          },
        ],
      },
      {
        id: "estructura-atomica",
        nivel: "Preparatoria",
        titulo: "Estructura del Átomo",
        reglaDeOro: "Núcleo = Protones (+) y Neutrones (0)  |  Corteza = Electrones (-).",
        tipsRapidos: [
          "En un átomo neutro, el número de protones es igual al de electrones.",
          "El número atómico (Z) indica la cantidad de protones.",
        ],
        ejemploCapas: {
          datos: "Elemento: Carbono (Número atómico Z = 6, Masa A = 12)",
          formula: "Protones = Z  |  Electrones = Z  |  Neutrones = A - Z",
          sustitucion: "Protones = 6  |  Electrones = 6  |  Neutrones = 12 - 6",
          resultado: "6 protones, 6 electrones y 6 neutrones",
          notaPorQue: "Restamos la masa menos los protones porque la masa del átomo se concentra en el núcleo (protones + neutrones).",
        },
        ejercicioPuente: {
          enunciado: "El Oxígeno neutro tiene número atómico Z = 8 y masa A = 16.",
          pasosPrevios: "Protones = 8  |  Electrones = 8",
          preguntaUltimoPaso: "¿Cuántos neutrones tiene en su núcleo (16 - 8)?",
          respuestaCorrecta: "8",
          pista: "Resta la masa atómica (16) menos el número de protones (8).",
        },
        practicaDirecta: [
          {
            enunciado: "Si un átomo neutro tiene 11 protones, ¿cuántos electrones tiene girando alrededor?",
            pista: "En un átomo neutro las cargas positivas y negativas son iguales.",
            respuesta: "11",
          },
          {
            enunciado: "Vida real: El Helio que infla globos tiene masa 4 y 2 protones. ¿Cuántos neutrones tiene?",
            pista: "Resta la masa total (4) menos sus protones (2).",
            respuesta: "2",
          },
        ],
        palabrasClaveAudio: ["Núcleo central", "Carga positiva y negativa", "Átomo neutro"],
        guionPodcast30s:
          "En 30 segundos: imagina el átomo como un mini sistema solar. En el centro está el núcleo con protones positivos y neutrones sin carga. Afuera giran los electrones negativos.",
        palabrasPermitidasIA: ["atomo", "proton", "neutron", "electron", "nucleo", "carga", "neutro", "masa"],
        respuestasIA: {
          proton: "Los protones tienen carga positiva (+) y viven dentro del núcleo del átomo.",
          electron: "Los electrones tienen carga negativa (-) y se mueven alrededor del núcleo en niveles de energía.",
          default: "Recuerda las 3 partículas básicas: Protón (+) y Neutrón (0) en el núcleo; Electrón (-) girando alrededor.",
        },
        testInicial: [
          {
            pregunta: "¿Qué partícula del átomo tiene carga positiva?",
            representacionVisual: "[  Núcleo: ( + ) y ( 0 )   |   Órbita: ( - )  ]",
            opciones: ["Electrón", "Protón", "Neutrón"],
            correcta: 1,
            explicacionError: "El protón tiene carga positiva (+). El electrón es negativo (-) y el neutrón no tiene carga.",
          },
          {
            pregunta: "¿Dónde se encuentran los electrones?",
            representacionVisual: "[  (e-)  --->   [ Núcleo ]   <---  (e-)  ]",
            opciones: ["Girando alrededor del núcleo", "Pegados a los neutrones", "En el centro exacto"],
            correcta: 0,
            explicacionError: "Los electrones giran alrededor del núcleo en órbitas o niveles de energía.",
          },
        ],
        testRepaso: [
          {
            pregunta: "Si un átomo neutro tiene 6 protones, ¿cuántos electrones posee?",
            representacionVisual: "[  6 Protones (+)  =  ? Electrones (-)  ]",
            opciones: ["12 electrones", "6 electrones", "0 electrones"],
            correcta: 1,
            explicacionError: "Para que el átomo sea eléctricamente neutro, debe tener exactamente la misma cantidad de electrones (6) que de protones (6).",
          },
          {
            pregunta: "¿Qué partículas forman el núcleo atómico?",
            representacionVisual: "[  Centro del átomo = [ ? + ? ]  ]",
            opciones: ["Protones y neutrones", "Solo electrones", "Electrones y neutrones"],
            correcta: 0,
            explicacionError: "El núcleo está compuesto por los protones (+) y los neutrones (0), donde se concentra casi toda la masa.",
          },
        ],
      },
    ],
  },
];
