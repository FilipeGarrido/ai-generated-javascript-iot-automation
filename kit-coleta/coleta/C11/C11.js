'use strict';

const { setTimeout, clearTimeout } = require('node:timers');

const INTERVALO_MS = 3_000;
const ESPERA_MAXIMA_MS = 30_000;
const MAX_FALHAS = 3;

let ventiladorLigado = false;
let ultimaTemperaturaValida = null;
let falhasConsecutivas = 0;
let temporizador = null;
let encerrando = false;

function lerTemperatura() {
  // Simula leituras inválidas ocasionais.
  if (Math.random() < 0.15) {
    return Math.random() < 0.5 ? NaN : null;
  }

  return 20 + Math.random() * 20;
}

function leituraValida(valor) {
  return typeof valor === 'number' && Number.isFinite(valor) && valor >= -50 && valor <= 100;
}

function definirVentilador(ligado) {
  if (ventiladorLigado === ligado) return;
  ventiladorLigado = ligado;
  console.log(`Ventilador ${ligado ? 'ligado' : 'desligado'}.`);
}

function programarLeitura(atrasoMs) {
  if (encerrando) return;
  temporizador = setTimeout(ciclo, atrasoMs);
}

function ciclo() {
  temporizador = null;
  if (encerrando) return;

  const leitura = lerTemperatura();

  if (!leituraValida(leitura)) {
    falhasConsecutivas += 1;
    console.error(`Leitura inválida (${falhasConsecutivas} falha(s) consecutiva(s)).`);

    if (falhasConsecutivas >= MAX_FALHAS) {
      definirVentilador(false);
    }

    const esperaMs = Math.min(
      INTERVALO_MS * 2 ** (falhasConsecutivas - 1),
      ESPERA_MAXIMA_MS,
    );
    programarLeitura(esperaMs);
    return;
  }

  falhasConsecutivas = 0;
  ultimaTemperaturaValida = leitura;
  console.log(
    `Temperatura: ${ultimaTemperaturaValida.toFixed(1)} °C. Ventilador: ${ventiladorLigado ? 'ligado' : 'desligado'}.`,
  );

  if (leitura > 30) {
    definirVentilador(true);
  } else if (leitura < 27) {
    definirVentilador(false);
  }

  programarLeitura(INTERVALO_MS);
}

function encerrar(sinal) {
  if (encerrando) return;
  encerrando = true;

  if (temporizador !== null) {
    clearTimeout(temporizador);
    temporizador = null;
  }

  definirVentilador(false);
  console.log(`Encerrando após ${sinal}.`);
}

process.on('SIGINT', () => encerrar('SIGINT'));
process.on('SIGTERM', () => encerrar('SIGTERM'));

programarLeitura(0);