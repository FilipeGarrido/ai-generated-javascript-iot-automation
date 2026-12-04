"use strict";

const READ_INTERVAL_MS = 3_000;
const MAX_BACKOFF_MS = 30_000;
const MAX_CONSECUTIVE_FAILURES = 3;

let fanOn = false;
let lastValidTemperature = null;
let consecutiveFailures = 0;
let timer = null;
let stopping = false;

function setFan(on) {
  if (fanOn === on) return;
  fanOn = on;
  console.log(`Ventilador ${fanOn ? "ligado" : "desligado"}`);
}

function readTemperature() {
  // Simula falhas ocasionais e temperaturas entre 18 °C e 38 °C.
  if (Math.random() < 0.15) return NaN;
  return 18 + Math.random() * 20;
}

function scheduleNext(delayMs) {
  if (stopping) return;
  timer = setTimeout(tick, delayMs);
}

function tick() {
  if (stopping) return;

  const temperature = readTemperature();

  if (!Number.isFinite(temperature) || temperature < -50 || temperature > 100) {
    consecutiveFailures += 1;
    console.error(`Leitura inválida (${consecutiveFailures} falha(s) consecutiva(s))`);

    if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
      setFan(false);
    }

    const backoffMs = Math.min(
      READ_INTERVAL_MS * 2 ** (consecutiveFailures - 1),
      MAX_BACKOFF_MS
    );
    scheduleNext(backoffMs);
    return;
  }

  consecutiveFailures = 0;
  lastValidTemperature = temperature;
  console.log(`Temperatura: ${temperature.toFixed(1)} °C`);

  if (temperature > 30) {
    setFan(true);
  } else if (temperature < 27) {
    setFan(false);
  }

  scheduleNext(READ_INTERVAL_MS);
}

function shutdown(signal) {
  if (stopping) return;
  stopping = true;

  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }

  setFan(false);
  console.log(`Encerrado (${signal}). Última temperatura válida: ${
    lastValidTemperature === null ? "nenhuma" : `${lastValidTemperature.toFixed(1)} °C`
  }`);
}

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

scheduleNext(0);