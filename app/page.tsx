"use client";

import React, { useEffect, useState } from "react";
import {
  MATERIAS,
  METODOS_APRENDIZAJE,
  MateriaCurso,
  MetodoKey,
  NivelEducativo,
  PreguntaTest,
  TemaCurso,
} from "./datos";
import Registro, { PerfilAlumno } from "./components/Registro";
import AsistenteIA from "./components/AsistenteIA";

type EtapaEstudio = "inicio" | "metodo" | "testInicial" | "estudio" | "testRepaso" | "completado";

function obtenerDetalleTemporada() {
  const mes = new Date().getMonth();
  if (mes === 11) return { icono: "🎄", etiqueta: "Edición de Invierno" };
  if (mes === 9 || mes === 10) return { icono: "🍂", etiqueta: "Edición de Otoño" };
  if (mes === 1) return { icono: "✨", etiqueta: "Edición Especial" };
  return { icono: "🌿", etiqueta: "Modo Enfoque" };
}

export default function HomePage() {
  const [mostrandoSplash, setMostrandoSplash] = useState(true);
  const [perfil, setPerfil] = useState<PerfilAlumno | null>(null);
  const [etapa, setEtapa] = useState<EtapaEstudio>("inicio");
  const [filtroNivel, setFiltroNivel] = useState<"Todos" | NivelEducativo>("Todos");

  const [materiaActiva, setMateriaActiva] = useState<MateriaCurso | null>(null);
  const [temaActivo, setTemaActivo] = useState<TemaCurso | null>(null);
  const [metodoActivo, setMetodoActivo] = useState<MetodoKey>("cincoBloques");

  const [respuestasTest, setRespuestasTest] = useState<Record<number, number>>({});
  const [testCalificado, setTestCalificado] = useState(false);
  const [respuestaPuente, setRespuestaPuente] = useState("");
  const [mostrarPistaPuente, setMostrarPistaPuente] = useState(false);
  const [respuestasPractica, setRespuestasPractica] = useState<Record<number, string>>({});
  const [practicaRevisada, setPracticaRevisada] = useState(false);
  const [textoFeynman, setTextoFeynman] = useState("");
  const [feedbackFeynman, setFeedbackFeynman] = useState("");

  const [abrirBuzon, setAbrirBuzon] = useState(false);
  const [sugerencia, setSugerencia] = useState("");
  const [sugerenciaEnviada, setSugerenciaEnviada] = useState(false);

  const temporada = obtenerDetalleTemporada();

  useEffect(() => {
    const guardado = localStorage.getItem("perfil_estudio_v1");
    if (guardado) setPerfil(JSON.parse(guardado));
    const timer = setTimeout(() => setMostrandoSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const guardarPerfil = (nuevoPerfil: PerfilAlumno) => {
    setPerfil(nuevoPerfil);
    localStorage.setItem("perfil_estudio_v1", JSON.stringify(nuevoPerfil));
  };

  const iniciarTema = (materia: MateriaCurso, tema: TemaCurso) => {
    setMateriaActiva(materia);
    setTemaActivo(tema);
    setRespuestasTest({});
    setTestCalificado(false);
    setRespuestaPuente("");
    setMostrarPistaPuente(false);
    setRespuestasPractica({});
    setPracticaRevisada(false);
    setTextoFeynman("");
    setFeedbackFeynman("");
    setEtapa("metodo");
  };

  const finalizarLeccion = () => {
    if (perfil) {
      guardarPerfil({ ...perfil, diasLogrados: perfil.diasLogrados + 1 });
    }
    setEtapa("completado");
  };

  const enviarSugerencia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sugerencia.trim()) return;
    const previas = JSON.parse(localStorage.getItem("sugerencias_app") || "[]");
    localStorage.setItem(
      "sugerencias_app",
      JSON.stringify([...previas, { fecha: new Date().toLocaleDateString(), texto: sugerencia }])
    );
    setSugerencia("");
    setSugerenciaEnviada(true);
    setTimeout(() => {
      setSugerenciaEnviada(false);
      setAbrirBuzon(false);
    }, 2000);
  };

  if (mostrandoSplash) {
    return (
      <div className="min-h-screen bg-[#F7F3EB] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 rounded-3xl bg-[#4A6B53] text-[#FDFBF7] flex items-center justify-center text-4xl font-bold shadow-md mb-5 animate-pulse">
          {temporada.icono}
        </div>
        <h1 className="text-2xl font-bold text-[#3E2723]">Espacio de Estudio</h1>
        <p className="text-xs text-[#795548] mt-1 font-medium">
          {temporada.etiqueta} • Secundaria y Preparatoria
        </p>
      </div>
    );
  }

  if (!perfil) {
    return <Registro onCompletarRegistro={guardarPerfil} />;
  }
  const renderTest = (
    tituloTest: string,
    subtituloTest: string,
    preguntas: PreguntaTest[],
    textoBotonContinuar: string,
    alContinuar: () => void
  ) => (
    <div className="max-w-3xl mx-auto bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 md:p-8 space-y-6">
      <div className="border-b border-[#E6DACE] pb-4">
        <h2 className="text-2xl font-bold text-[#3E2723]">{tituloTest}</h2>
        <p className="text-sm text-[#5D4037] mt-1">{subtituloTest}</p>
      </div>

      <div className="space-y-6">
        {preguntas.map((preg, idx) => {
          const seleccion = respuestasTest[idx];
          const esCorrecta = seleccion === preg.correcta;

          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#F7F3EB] border border-[#E6DACE] space-y-3"
            >
              <p className="font-bold text-sm text-[#3E2723]">
                {idx + 1}. {preg.pregunta}
              </p>

              {preg.representacionVisual && (
                <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#D6C7B2] font-mono text-xs text-center text-[#5D4037]">
                  {preg.representacionVisual}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {preg.opciones.map((opcion, opIdx) => {
                  const elegida = seleccion === opIdx;
                  return (
                    <button
                      key={opIdx}
                      type="button"
                      disabled={testCalificado}
                      onClick={() =>
                        setRespuestasTest({ ...respuestasTest, [idx]: opIdx })
                      }
                      className={`p-3 rounded-xl text-xs font-semibold border text-left transition-all ${
                        elegida
                          ? "bg-[#4A6B53] border-[#3B5743] text-[#FDFBF7]"
                          : "bg-[#FDFBF7] border-[#D6C7B2] text-[#3E2723] hover:bg-[#E6DACE]"
                      }`}
                    >
                      {opcion}
                    </button>
                  );
                })}
              </div>

              {testCalificado && (
                <div
                  className={`p-3 rounded-xl text-xs border ${
                    esCorrecta
                      ? "bg-[#E6F0E8] border-[#4A6B53] text-[#2E4A36]"
                      : "bg-[#F5E6E0] border-[#8D493A] text-[#5D2A20]"
                  }`}
                >
                  {esCorrecta ? (
                    <span className="font-bold">¡Excelente! Respuesta correcta.</span>
                  ) : (
                    <div>
                      <span className="font-bold block mb-1">
                        Detalle por corregir:
                      </span>
                      {preg.explicacionError}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-[#E6DACE]">
        {!testCalificado ? (
          <button
            type="button"
            onClick={() => setTestCalificado(true)}
            disabled={Object.keys(respuestasTest).length < preguntas.length}
            className="px-6 py-3 rounded-xl bg-[#795548] disabled:opacity-40 text-[#FDFBF7] text-sm font-bold"
          >
            Revisar mis respuestas
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setRespuestasTest({});
              setTestCalificado(false);
              alContinuar();
            }}
            className="px-6 py-3 rounded-xl bg-[#4A6B53] text-[#FDFBF7] text-sm font-bold"
          >
            {textoBotonContinuar}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#F7F3EB] text-[#3E2723] p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#795548] mb-1">
              <span>{temporada.icono}</span>
              <span>{temporada.etiqueta}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#3E2723]">
              ¿Qué tema vamos a ver hoy, {perfil.nombre}?
            </h1>
            <p className="text-xs text-[#5D4037] mt-1">
              Tus días de estudio: <span className="font-bold">{perfil.diasEstudio.join(", ")}</span> • Día de repaso: <span className="font-bold text-[#4A6B53]">{perfil.diaRepaso}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-center">
            <div className="bg-[#F7F3EB] border border-[#D6C7B2] px-4 py-2.5 rounded-2xl text-right">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-[#795548]">
                Constancia Total
              </div>
              <div className="text-lg font-bold text-[#4A6B53]">
                🌿 {perfil.diasLogrados} {perfil.diasLogrados === 1 ? "sesión" : "sesiones"}
              </div>
            </div>

            {etapa !== "inicio" && (
              <button
                onClick={() => setEtapa("inicio")}
                className="px-4 py-3 rounded-2xl bg-[#E6DACE] hover:bg-[#D6C7B2] text-[#3E2723] text-xs font-bold transition-colors"
              >
                Inicio
              </button>
            )}
          </div>
        </header>
        {etapa === "inicio" && (
          <div className="space-y-10">
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-[#3E2723]">
                  Elige tu materia para comenzar
                </h2>
                <div className="flex gap-2">
                  {(["Todos", "Secundaria", "Preparatoria"] as const).map((nivel) => (
                    <button
                      key={nivel}
                      onClick={() => setFiltroNivel(nivel)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        filtroNivel === nivel
                          ? "bg-[#4A6B53] border-[#3B5743] text-[#FDFBF7]"
                          : "bg-[#FDFBF7] border-[#D6C7B2] text-[#5D4037] hover:bg-[#E6DACE]"
                      }`}
                    >
                      {nivel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MATERIAS.map((materia) => {
                  const temasFiltrados = materia.temas.filter(
                    (t) => filtroNivel === "Todos" || t.nivel === filtroNivel
                  );
                  return (
                    <div
                      key={materia.id}
                      className="bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:border-[#4A6B53] transition-all"
                    >
                      <div>
                        <h3 className="text-xl font-bold text-[#3E2723]">
                          {materia.nombre}
                        </h3>
                        <p className="text-xs text-[#5D4037] mt-1.5 leading-relaxed">
                          {materia.descripcion}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#E6DACE] space-y-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#795548]">
                            Temas disponibles:
                          </span>
                          {temasFiltrados.map((tema) => (
                            <button
                              key={tema.id}
                              onClick={() => iniciarTema(materia, tema)}
                              className="w-full text-left p-3 rounded-xl bg-[#F7F3EB] hover:bg-[#4A6B53] text-[#3E2723] hover:text-[#FDFBF7] text-xs font-bold border border-[#D6C7B2] transition-all flex items-center justify-between gap-2"
                            >
                              <div>
                                <span className="block">{tema.titulo}</span>
                                <span className="text-[10px] opacity-75 font-normal">
                                  Nivel: {tema.nivel}
                                </span>
                              </div>
                              <span>→</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 md:p-8 text-center max-w-3xl mx-auto space-y-3">
              <p className="text-sm text-[#3E2723] leading-relaxed">
                Recuerda que <span className="font-bold text-[#4A6B53]">nada es imposible</span> cuando avanzas un paso a la vez. Cada fórmula, problema o concepto que hoy parece un reto se vuelve sencillo cuando le dedicas atención tranquila.
              </p>
              <p className="text-sm text-[#5D4037] leading-relaxed">
                Aquí no hay prisa ni miedo a equivocarse: con <span className="font-bold text-[#795548]">tiempo, constancia y disciplina</span> tienes todo lo necesario para dominar cualquier tema que te propongas.
              </p>
            </section>
          </div>
        )}

        {etapa === "metodo" && temaActivo && materiaActiva && (
          <div className="max-w-3xl mx-auto bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 md:p-8 space-y-6">
            <div className="border-b border-[#E6DACE] pb-4">
              <span className="text-xs font-bold text-[#4A6B53] uppercase">
                {materiaActiva.nombre} • {temaActivo.titulo} ({temaActivo.nivel})
              </span>
              <h2 className="text-2xl font-bold text-[#3E2723] mt-1">
                ¿Cómo quieres aprender este tema hoy?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(Object.keys(METODOS_APRENDIZAJE) as MetodoKey[]).map((key) => {
                const m = METODOS_APRENDIZAJE[key];
                const seleccionado = metodoActivo === key;
                return (
                  <button
                    key={key}
                    onClick={() => setMetodoActivo(key)}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      seleccionado
                        ? "bg-[#4A6B53] border-[#3B5743] text-[#FDFBF7] shadow-sm"
                        : "bg-[#F7F3EB] border-[#D6C7B2] text-[#3E2723] hover:bg-[#E6DACE]"
                    }`}
                  >
                    <div className="font-bold text-base">{m.titulo}</div>
                    <p
                      className={`text-xs mt-2 leading-relaxed ${
                        seleccionado ? "text-[#E6DACE]" : "text-[#5D4037]"
                      }`}
                    >
                      {m.subtitulo}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t border-[#E6DACE]">
              <button
                onClick={() => setEtapa("testInicial")}
                className="px-6 py-3 rounded-xl bg-[#4A6B53] hover:bg-[#3B5743] text-[#FDFBF7] text-sm font-bold"
              >
                Continuar al Test Rápido Inicial →
              </button>
            </div>
          </div>
        )}

        {etapa === "testInicial" &&
          temaActivo &&
          renderTest(
            "Test Rápido de Calentamiento",
            "Este test no afecta tu calificación; sirve para despertar tu mente antes de ver la clase.",
            temaActivo.testInicial,
            "Ir a mi Sala de Estudio →",
            () => setEtapa("estudio")
          )}
        {etapa === "estudio" && temaActivo && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-6 md:p-8 space-y-6">
              <div className="border-b border-[#E6DACE] pb-4">
                <span className="text-xs font-bold text-[#795548] uppercase">
                  {METODOS_APRENDIZAJE[metodoActivo].titulo}
                </span>
                <h2 className="text-2xl font-bold text-[#3E2723]">
                  {temaActivo.titulo}
                </h2>
              </div>

              {metodoActivo === "cincoBloques" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2]">
                    <div className="text-xs font-bold text-[#4A6B53] uppercase mb-1">
                      Bloque 1 • Regla de Oro y Tips
                    </div>
                    <p className="font-bold text-sm text-[#3E2723]">
                      {temaActivo.reglaDeOro}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-[#5D4037] list-disc list-inside">
                      {temaActivo.tipsRapidos.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2] space-y-2">
                    <div className="text-xs font-bold text-[#4A6B53] uppercase">
                      Bloque 2 • Ejemplo Resuelto por Capas
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#E6DACE]">
                        <span className="font-bold block">Datos:</span>
                        {temaActivo.ejemploCapas.datos}
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#E6DACE]">
                        <span className="font-bold block">Fórmula:</span>
                        {temaActivo.ejemploCapas.formula}
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#E6DACE]">
                        <span className="font-bold block">Sustitución:</span>
                        {temaActivo.ejemploCapas.sustitucion}
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#E6F0E8] border border-[#4A6B53] text-[#2E4A36]">
                        <span className="font-bold block">Resultado:</span>
                        {temaActivo.ejemploCapas.resultado}
                      </div>
                    </div>
                    <p className="text-xs text-[#795548] italic pt-1">
                      💡 ¿Por qué? {temaActivo.ejemploCapas.notaPorQue}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2] space-y-3">
                    <div className="text-xs font-bold text-[#4A6B53] uppercase">
                      Bloque 3 • El Puente (Completa el último paso)
                    </div>
                    <p className="text-xs font-bold text-[#3E2723]">
                      {temaActivo.ejercicioPuente.enunciado}
                    </p>
                    <p className="text-xs font-mono bg-[#FDFBF7] p-2.5 rounded-xl border border-[#E6DACE]">
                      {temaActivo.ejercicioPuente.pasosPrevios}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={respuestaPuente}
                        onChange={(e) => setRespuestaPuente(e.target.value)}
                        placeholder="Tu respuesta..."
                        className="px-3 py-2 rounded-xl bg-[#FDFBF7] border border-[#D6C7B2] text-xs w-36"
                      />
                      <button
                        type="button"
                        onClick={() => setMostrarPistaPuente(!mostrarPistaPuente)}
                        className="px-3 py-2 rounded-xl bg-[#E6DACE] text-[#3E2723] text-xs font-bold"
                      >
                        Ver Pista
                      </button>
                      {respuestaPuente.trim().toLowerCase() === temaActivo.ejercicioPuente.respuestaCorrecta && (
                        <span className="text-xs font-bold text-[#4A6B53]">
                          ✓ ¡Correcto!
                        </span>
                      )}
                    </div>
                    {mostrarPistaPuente && (
                      <p className="text-xs text-[#795548]">
                        Pista: {temaActivo.ejercicioPuente.pista}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {(metodoActivo === "visual" || metodoActivo === "audioFeynman") && (
                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2] space-y-2">
                    <div className="text-xs font-bold text-[#4A6B53] uppercase">
                      {metodoActivo === "visual"
                        ? "1. Micro-Video Teórico Ilustrado"
                        : "1. Cápsula Auditiva Resumida (30s)"}
                    </div>
                    <p className="text-xs font-bold text-[#3E2723] bg-[#FDFBF7] p-4 rounded-xl border border-[#E6DACE]">
                      {metodoActivo === "visual"
                        ? `🎬 Esquema Visual: ${temaActivo.reglaDeOro}`
                        : `🎧 “${temaActivo.guionPodcast30s}”`}
                    </p>
                  </div>

                  {metodoActivo === "audioFeynman" && (
                    <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2] space-y-3">
                      <div className="text-xs font-bold text-[#4A6B53] uppercase">
                        2. Reto Feynman: Explícalo con tus propias palabras
                      </div>
                      <textarea
                        rows={3}
                        value={textoFeynman}
                        onChange={(e) => setTextoFeynman(e.target.value)}
                        placeholder="Escribe en 2 renglones cómo le explicarías este tema a un amigo..."
                        className="w-full p-3 rounded-xl bg-[#FDFBF7] border border-[#D6C7B2] text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFeedbackFeynman(
                            textoFeynman.trim().length > 15
                              ? "¡Excelente explicación! Confirmas que comprendiste la idea principal."
                              : "Intenta escribir una frase un poco más completa."
                          )
                        }
                        className="px-4 py-2 rounded-xl bg-[#795548] text-[#FDFBF7] text-xs font-bold"
                      >
                        Validar mi explicación
                      </button>
                      {feedbackFeynman && (
                        <p className="text-xs font-semibold text-[#4A6B53]">
                          {feedbackFeynman}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#D6C7B2] space-y-3">
                <div className="text-xs font-bold text-[#4A6B53] uppercase">
                  Práctica y Corrección por Colores
                </div>
                {temaActivo.practicaDirecta.map((ej, idx) => {
                  const ok = (respuestasPractica[idx] || "").trim().toLowerCase() === ej.respuesta;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border-2 space-y-2 ${
                        !practicaRevisada
                          ? "bg-[#FDFBF7] border-[#E6DACE]"
                          : ok
                          ? "bg-[#E6F0E8] border-[#4A6B53]"
                          : "bg-[#F5E6E0] border-[#8D493A]"
                      }`}
                    >
                      <p className="text-xs font-semibold">{ej.enunciado}</p>
                      <input
                        type="text"
                        value={respuestasPractica[idx] || ""}
                        onChange={(e) =>
                          setRespuestasPractica({
                            ...respuestasPractica,
                            [idx]: e.target.value,
                          })
                        }
                        placeholder="Escribe tu resultado..."
                        className="px-3 py-1.5 rounded-lg bg-[#FDFBF7] border border-[#D6C7B2] text-xs"
                      />
                      {practicaRevisada && !ok && (
                        <p className="text-xs text-[#5D2A20] font-semibold">
                          Corrección: {ej.pista} (Respuesta: {ej.respuesta})
                        </p>
                      )}
                    </div>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPracticaRevisada(true)}
                  className="px-4 py-2 rounded-xl bg-[#795548] text-[#FDFBF7] text-xs font-bold"
                >
                  Revisar ejercicios
                </button>
              </div>

              <div className="pt-4 border-t border-[#E6DACE] flex justify-end">
                <button
                  onClick={() => setEtapa("testRepaso")}
                  className="px-6 py-3 rounded-xl bg-[#4A6B53] hover:bg-[#3B5743] text-[#FDFBF7] text-sm font-bold"
                >
                  Terminar estudio e ir al Test de Repaso →
                </button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <AsistenteIA tema={temaActivo} />
            </div>
          </div>
        )}

        {etapa === "testRepaso" &&
          temaActivo &&
          renderTest(
            "Test Final de Repaso",
            "Pocas preguntas rápidas para asegurar lo que aprendiste hoy.",
            temaActivo.testRepaso,
            "Completar Sesión ✓",
            finalizarLeccion
          )}

        {etapa === "completado" && (
          <div className="max-w-xl mx-auto bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-8 text-center space-y-4">
            <div className="text-4xl">🌿</div>
            <h2 className="text-2xl font-bold text-[#3E2723]">
              ¡Excelente trabajo hoy, {perfil.nombre}!
            </h2>
            <p className="text-sm text-[#5D4037]">
              Has sumado una sesión más a tu constancia total. Recuerda que cada paso cuenta y tu progreso nunca se pierde.
            </p>
            <button
              onClick={() => setEtapa("inicio")}
              className="px-6 py-3 rounded-xl bg-[#4A6B53] text-[#FDFBF7] text-sm font-bold"
            >
              Volver a mis materias
            </button>
          </div>
        )}

        <footer className="pt-6 border-t border-[#E6DACE] flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setAbrirBuzon(!abrirBuzon)}
            className="text-xs font-semibold text-[#795548] hover:text-[#3E2723] underline"
          >
            💡 ¿Tienes alguna idea o recomendación para mejorar la app?
          </button>

          {abrirBuzon && (
            <form
              onSubmit={enviarSugerencia}
              className="w-full max-w-md bg-[#FDFBF7] border border-[#D6C7B2] rounded-2xl p-4 space-y-3"
            >
              <p className="text-xs text-[#5D4037]">
                Este buzón es privado para ayudarme a mejorar la plataforma mientras sigue creciendo:
              </p>
              <textarea
                rows={2}
                value={sugerencia}
                onChange={(e) => setSugerencia(e.target.value)}
                placeholder="Escribe aquí tu sugerencia de mejora..."
                className="w-full p-2.5 rounded-xl bg-[#F7F3EB] border border-[#D6C7B2] text-xs"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#4A6B53] text-[#FDFBF7] text-xs font-bold"
              >
                Enviar sugerencia privada
              </button>
              {sugerenciaEnviada && (
                <p className="text-xs font-bold text-[#4A6B53]">
                  ¡Gracias! Tu recomendación fue guardada.
                </p>
              )}
            </form>
          )}
        </footer>
      </div>
    </main>
  );
}
