"use client";

import React, { useState } from "react";

type MetodoKey = "pomodoro" | "activeRecall" | "feynman" | "intercalada";

interface MetodoInfo {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  pasos: string[];
  idealPara: string;
}

const METODOS_ESTUDIO: Record<MetodoKey, MetodoInfo> = {
  pomodoro: {
    titulo: "Técnica Pomodoro",
    subtitulo: "Bloques de enfoque intenso + descansos breves",
    descripcion:
      "Divide tu sesión en intervalos de 25 minutos de máxima concentración seguidos de 5 minutos de descanso para evitar la fatiga mental.",
    pasos: [
      "Elige un tema concreto (ej. Ecuaciones cuadráticas).",
      "Pon un temporizador de 25 minutos sin distracciones.",
      "Descansa 5 minutos lejos de la pantalla.",
      "Cada 4 bloques, toma un descanso largo de 15-20 minutos.",
    ],
    idealPara: "Resolver series largas de ejercicios y mantener la disciplina.",
  },
  activeRecall: {
    titulo: "Active Recall (Recuerdo Activo)",
    subtitulo: "Pon a prueba tu memoria sin mirar tus apuntes",
    descripcion:
      "En lugar de releer la teoría pasivamente, obliga a tu cerebro a recuperar las fórmulas y procedimientos desde cero.",
    pasos: [
      "Lee la explicación o mira el video del tema una sola vez.",
      "Cierra el cuaderno y escribe todo lo que recuerdes en una hoja en blanco.",
      "Intenta resolver un problema tipo sin ver la fórmula.",
      "Revisa tus apuntes solo para corregir los huecos que olvidaste.",
    ],
    idealPara: "Memorizar fórmulas, identidades trigonométricas y teoremas.",
  },
  feynman: {
    titulo: "Técnica Feynman",
    subtitulo: "Aprende explicando el concepto con palabras simples",
    descripcion:
      "Si no puedes explicar un tema matemático de forma sencilla, es señal de que aún hay partes que no comprendes del todo.",
    pasos: [
      "Escribe el nombre del concepto en la parte superior de una hoja.",
      "Explícalo en voz alta o por escrito como si se lo enseñaras a alguien que no sabe nada del tema.",
      "Identifica en qué parte te trabas o usas palabras demasiado complicadas.",
      "Vuelve al material original, aclara esa duda y simplifica tu explicación.",
    ],
    idealPara: "Entender la lógica detrás del Cálculo, Álgebra lineal o Física.",
  },
  intercalada: {
    titulo: "Práctica Intercalada",
    subtitulo: "Mezcla distintos tipos de problemas en una misma sesión",
    descripcion:
      "Evita hacer 20 ejercicios idénticos seguidos; alterna temas diferentes para entrenar tu cerebro a identificar qué herramienta usar.",
    pasos: [
      "Selecciona 3 temas distintos vistos en la semana.",
      "Resuelve 2 ejercicios del Tema A, luego 2 del Tema B y 2 del Tema C.",
      "Analiza por qué aplicaste cada método antes de empezar a operar.",
      "Anota los errores comunes al cambiar de un tema a otro.",
    ],
    idealPara: "Prepararte para exámenes reales donde los problemas vienen mezclados.",
  },
};
const HORARIO_SEMANAL = [
  {
    dia: "Lunes",
    enfoque: "Fundamentos y Teoría",
    materia: "Álgebra y Funciones",
    bloques: [
      { hora: "16:00 - 16:45", actividad: "Bloque 1: Lectura teórica y fórmulas" },
      { hora: "16:55 - 17:40", actividad: "Bloque 2: Ejemplos guiados paso a paso" },
      { hora: "17:50 - 18:35", actividad: "Bloque 3: Ejercicios básicos de práctica" },
    ],
  },
  {
    dia: "Martes",
    enfoque: "Resolución Guiada",
    materia: "Geometría y Trigonometría",
    bloques: [
      { hora: "16:00 - 16:45", actividad: "Bloque 1: Demostraciones e identidades" },
      { hora: "16:55 - 17:40", actividad: "Bloque 2: Problemas nivel intermedio" },
      { hora: "17:50 - 18:35", actividad: "Bloque 3: Repaso activo sin apuntes" },
    ],
  },
  {
    dia: "Miércoles",
    enfoque: "Profundización",
    materia: "Cálculo Diferencial",
    bloques: [
      { hora: "16:00 - 16:45", actividad: "Bloque 1: Límites y reglas de derivación" },
      { hora: "16:55 - 17:40", actividad: "Bloque 2: Problemas de razón de cambio" },
      { hora: "17:50 - 18:35", actividad: "Bloque 3: Explicación con método Feynman" },
    ],
  },
  {
    dia: "Jueves",
    enfoque: "Conexión de Ciencias",
    materia: "Física / Química Aplicada",
    bloques: [
      { hora: "16:00 - 16:45", actividad: "Bloque 1: Modelado de fenómenos" },
      { hora: "16:55 - 17:40", actividad: "Bloque 2: Resolución de casos aplicados" },
      { hora: "17:50 - 18:35", actividad: "Bloque 3: Práctica intercalada de temas" },
    ],
  },
  {
    dia: "Viernes",
    enfoque: "Evaluación y Repaso",
    materia: "Simulacro Semanal",
    bloques: [
      { hora: "16:00 - 16:45", actividad: "Bloque 1: Test cronometrado sin apuntes" },
      { hora: "16:55 - 17:40", actividad: "Bloque 2: Corrección de errores clave" },
      { hora: "17:50 - 18:35", actividad: "Bloque 3: Resumen y mapa de la semana" },
    ],
  },
];
export default function HomePage() {
  const [metodoSeleccionado, setMetodoSeleccionado] = useState<MetodoKey>("pomodoro");
  const [diaActivo, setDiaActivo] = useState<string>("Lunes");

  const metodoActual = METODOS_ESTUDIO[metodoSeleccionado];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="border-b border-slate-800 pb-8">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 mb-3">
            Plataforma de Aprendizaje
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Mi Curso de Matemáticas
          </h1>
          <p className="mt-3 text-slate-400 text-lg max-w-2xl">
            Organiza tu semana de estudio de lunes a viernes en 3 bloques diarios y
            elige la estrategia ideal para dominar cada tema.
          </p>
        </header>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              1. Elige tu Método de Estudio
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Selecciona una técnica para ver cómo aplicarla en tus 3 bloques de hoy.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(Object.keys(METODOS_ESTUDIO) as MetodoKey[]).map((key) => {
              const activo = metodoSeleccionado === key;
              return (
                <button
                  key={key}
                  onClick={() => setMetodoSeleccionado(key)}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    activo
                      ? "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-950/50"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70"
                  }`}
                >
                  <div className="font-semibold text-sm md:text-base">
                    {METODOS_ESTUDIO[key].titulo}
                  </div>
                  <div
                    className={`text-xs mt-1 line-clamp-1 ${
                      activo ? "text-indigo-200" : "text-slate-500"
                    }`}
                  >
                    {METODOS_ESTUDIO[key].subtitulo}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-indigo-400">
                  {metodoActual.titulo}
                </h3>
                <p className="text-slate-300 text-sm mt-1">
                  {metodoActual.subtitulo}
                </p>
              </div>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg self-start">
                Ideal para: {metodoActual.idealPara}
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed">
              {metodoActual.descripcion}
            </p>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Pasos para aplicarlo hoy:
              </h4>
              <ol className="grid md:grid-cols-2 gap-3">
                {metodoActual.pasos.map((paso, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-xs flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-sm text-slate-200">{paso}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              2. Horario Semanal (3 Bloques por Día)
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Haz clic en un día para resaltar tus 3 bloques de estudio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {HORARIO_SEMANAL.map((item) => {
              const esHoy = diaActivo === item.dia;
              return (
                <div
                  key={item.dia}
                  onClick={() => setDiaActivo(item.dia)}
                  className={
                    esHoy
                      ? "cursor-pointer rounded-2xl p-5 border transition-all bg-slate-900 border-indigo-500 ring-1 ring-indigo-500/40"
                      : "cursor-pointer rounded-2xl p-5 border transition-all bg-slate-900/50 border-slate-800 hover:border-slate-700"
                  }
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg text-white">
                      {item.dia}
                    </span>
                    {esHoy && (
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-indigo-400">
                    {item.materia}
                  </p>
                  <p className="text-xs text-slate-500 mb-4">{item.enfoque}</p>

                  <div className="space-y-2.5">
                    {item.bloques.map((bloque, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/70"
                      >
                        <div className="text-xs font-mono text-slate-400">
                          {bloque.hora}
                        </div>
                        <div className="text-xs text-slate-200 mt-0.5">
                          {bloque.actividad}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
