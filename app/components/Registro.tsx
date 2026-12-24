"use client";

import React, { useState } from "react";
import {
  DIAS_DISPONIBLES,
  DiaSemana,
  INTENSIDADES,
  IntensidadKey,
} from "../datos";

export interface PerfilAlumno {
  nombre: string;
  intensidad: IntensidadKey;
  diasEstudio: DiaSemana[];
  diaRepaso: DiaSemana;
  diasLogrados: number;
}

interface RegistroProps {
  onCompletarRegistro: (perfil: PerfilAlumno) => void;
}

export default function Registro({ onCompletarRegistro }: RegistroProps) {
  const [nombre, setNombre] = useState("");
  const [intensidad, setIntensidad] = useState<IntensidadKey>("normal");
  const [diasEstudio, setDiasEstudio] = useState<DiaSemana[]>([]);
  const [diaRepaso, setDiaRepaso] = useState<DiaSemana | "">("");
  const [error, setError] = useState("");

  const configActual = INTENSIDADES[intensidad];

  const cambiarIntensidad = (nueva: IntensidadKey) => {
    setIntensidad(nueva);
    setDiasEstudio([]);
    setDiaRepaso("");
    setError("");
  };

  const toggleDiaEstudio = (dia: DiaSemana) => {
    setError("");
    if (dia === diaRepaso) {
      setDiaRepaso("");
    }
    if (diasEstudio.includes(dia)) {
      setDiasEstudio(diasEstudio.filter((d) => d !== dia));
    } else {
      if (diasEstudio.length >= configActual.diasEstudio) {
        setError(
          `En ${configActual.nombre} solo puedes elegir ${configActual.diasEstudio} días de estudio.`
        );
        return;
      }
      setDiasEstudio([...diasEstudio, dia]);
    }
  };

  const seleccionarDiaRepaso = (dia: DiaSemana) => {
    setError("");
    if (diasEstudio.includes(dia)) {
      setDiasEstudio(diasEstudio.filter((d) => d !== dia));
    }
    setDiaRepaso(dia === diaRepaso ? "" : dia);
  };

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setError("Por favor escribe tu nombre para comenzar.");
      return;
    }
    if (diasEstudio.length !== configActual.diasEstudio) {
      setError(
        `Selecciona exactamente ${configActual.diasEstudio} días de estudio.`
      );
      return;
    }
    if (!diaRepaso) {
      setError("Selecciona 1 día exclusivo para tu repaso semanal.");
      return;
    }

    onCompletarRegistro({
      nombre: nombre.trim(),
      intensidad,
      diasEstudio,
      diaRepaso,
      diasLogrados: 0,
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#3E2723] flex items-center justify-center p-6">
      <form
        onSubmit={handleGuardar}
        className="w-full max-w-2xl bg-[#FDFBF7] border border-[#D6C7B2] rounded-3xl p-8 md:p-10 shadow-sm space-y-8"
      >
        <div className="border-b border-[#E6DACE] pb-5">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#E6DACE] text-[#5D4037] rounded-full mb-2">
            Configuración Inicial
          </span>
          <h1 className="text-3xl font-bold text-[#3E2723]">
            Bienvenido a tu Espacio de Estudio
          </h1>
          <p className="text-sm text-[#5D4037] mt-1">
            Organiza tu ritmo semanal sin presiones: tú decides qué días avanzar y qué día repasar.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-[#3E2723]">
            1. ¿Cómo te llamas?
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Escribe tu nombre..."
            className="w-full px-4 py-3 rounded-xl bg-[#F7F3EB] border border-[#D6C7B2] text-[#3E2723] placeholder-[#8D6E63] focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-bold text-[#3E2723]">
            2. Elige tu intensidad semanal
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(Object.keys(INTENSIDADES) as IntensidadKey[]).map((key) => {
              const item = INTENSIDADES[key];
              const activo = intensidad === key;
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => cambiarIntensidad(key)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    activo
                      ? "bg-[#4A6B53] border-[#3B5743] text-[#FDFBF7] shadow-sm"
                      : "bg-[#F7F3EB] border-[#D6C7B2] text-[#3E2723] hover:bg-[#EFE8DC]"
                  }`}
                >
                  <div className="font-bold text-sm">{item.nombre}</div>
                  <div
                    className={`text-xs mt-1 ${
                      activo ? "text-[#E6DACE]" : "text-[#5D4037]"
                    }`}
                  >
                    {item.descripcion}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-[#3E2723]">
              3. Elige tus {configActual.diasEstudio} días de estudio
            </label>
            <span className="text-xs font-semibold text-[#4A6B53]">
              {diasEstudio.length} / {configActual.diasEstudio} seleccionados
            </span>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {DIAS_DISPONIBLES.map((dia) => {
              const seleccionado = diasEstudio.includes(dia);
              return (
                <button
                  type="button"
                  key={dia}
                  onClick={() => toggleDiaEstudio(dia)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                    seleccionado
                      ? "bg-[#4A6B53] border-[#3B5743] text-[#FDFBF7]"
                      : "bg-[#F7F3EB] border-[#D6C7B2] text-[#5D4037] hover:bg-[#E6DACE]"
                  }`}
                >
                  {dia}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-[#3E2723]">
              4. Elige 1 solo día de repaso
            </label>
            <span className="text-xs font-semibold text-[#795548]">
              {diaRepaso ? `Repaso: ${diaRepaso}` : "0 / 1 seleccionado"}
            </span>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {DIAS_DISPONIBLES.map((dia) => {
              const esRepaso = diaRepaso === dia;
              return (
                <button
                  type="button"
                  key={dia}
                  onClick={() => seleccionarDiaRepaso(dia)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                    esRepaso
                      ? "bg-[#795548] border-[#5D4037] text-[#FDFBF7]"
                      : "bg-[#F7F3EB] border-[#D6C7B2] text-[#5D4037] hover:bg-[#E6DACE]"
                  }`}
                >
                  {dia}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[#EFE8DC] border border-[#795548] text-[#5D4037] text-xs font-semibold">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-[#4A6B53] hover:bg-[#3B5743] text-[#FDFBF7] font-bold text-base transition-all shadow-sm"
        >
          Comenzar mi Plan de Estudio
        </button>
      </form>
    </div>
  );
}
