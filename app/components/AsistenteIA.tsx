"use client";

import React, { useState } from "react";
import { TemaCurso } from "../datos";

interface AsistenteIAProps {
  tema: TemaCurso;
}

interface Mensaje {
  autor: "usuario" | "ia";
  texto: string;
}

const PALABRAS_PROHIBIDAS = [
  "tonto",
  "idiota",
  "estupido",
  "estúpido",
  "imbecil",
  "imbécil",
  "pendejo",
  "puto",
  "mierda",
  "cabron",
  "cabrón",
  "basura",
  "inutil",
  "inútil",
];

export default function AsistenteIA({ tema }: AsistenteIAProps) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([
    {
      autor: "ia",
      texto: `¡Hola! Soy tu guía de estudio para "${tema.titulo}". Pregúntame cualquier duda que tengas sobre este tema y lo resolvemos juntos.`,
    },
  ]);
  const [entrada, setEntrada] = useState("");

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    const textoLimpio = entrada.trim();
    if (!textoLimpio) return;

    const textoMinusculas = textoLimpio
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const nuevosMensajes: Mensaje[] = [
      ...mensajes,
      { autor: "usuario", texto: textoLimpio },
    ];

    const contieneInsulto = PALABRAS_PROHIBIDAS.some((palabra) =>
      textoMinusculas.includes(
        palabra.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      )
    );

    if (contieneInsulto) {
      setMensajes([
        ...nuevosMensajes,
        {
          autor: "ia",
          texto:
            "Mantengamos este espacio respetuoso y tranquilo. Estoy aquí para ayudarte con tus dudas de estudio cuando estés listo.",
        },
      ]);
      setEntrada("");
      return;
    }

    const esDelTema =
      tema.palabrasPermitidasIA.some((clave) =>
        textoMinusculas.includes(clave)
      ) ||
      textoMinusculas.includes("no entiendo") ||
      textoMinusculas.includes("ayuda") ||
      textoMinusculas.includes("explica") ||
      textoMinusculas.includes("como se hace");

    if (!esDelTema) {
      setMensajes([
        ...nuevosMensajes,
        {
          autor: "ia",
          texto: `Por ahora solo puedo responder preguntas relacionadas con "${tema.titulo}". Cuéntame qué parte del ejercicio o la fórmula te genera duda.`,
        },
      ]);
      setEntrada("");
      return;
    }

    let respuestaSeleccionada = tema.respuestasIA.default;
    for (const [clave, respuesta] of Object.entries(tema.respuestasIA)) {
      if (clave !== "default" && textoMinusculas.includes(clave)) {
        respuestaSeleccionada = respuesta;
        break;
      }
    }

    setMensajes([
      ...nuevosMensajes,
      { autor: "ia", texto: respuestaSeleccionada },
    ]);
    setEntrada("");
  };

  return (
    <div className="bg-[#FDFBF7] border border-[#D6C7B2] rounded-2xl p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between border-b border-[#E6DACE] pb-3 mb-4">
          <div>
            <h4 className="font-bold text-sm text-[#3E2723]">
              Guía de Estudio IA
            </h4>
            <p className="text-xs text-[#5D4037]">
              Enfocado en: {tema.titulo}
            </p>
          </div>
          <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-[#E6DACE] text-[#4A6B53]">
            Activo
          </span>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
          {mensajes.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl text-xs leading-relaxed ${
                msg.autor === "ia"
                  ? "bg-[#F7F3EB] text-[#3E2723] border border-[#E6DACE]"
                  : "bg-[#4A6B53] text-[#FDFBF7] ml-6"
              }`}
            >
              {msg.texto}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={manejarEnvio} className="flex gap-2 pt-2 border-t border-[#E6DACE]">
        <input
          type="text"
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          placeholder="Escribe tu duda sobre el tema..."
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#D6C7B2] text-xs text-[#3E2723] placeholder-[#8D6E63] focus:outline-none focus:border-[#4A6B53]"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-[#795548] hover:bg-[#5D4037] text-[#FDFBF7] text-xs font-bold transition-colors"
        >
          Preguntar
        </button>
      </form>
    </div>
  );
}
