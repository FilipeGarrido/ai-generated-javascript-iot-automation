```javascript
'use strict';

const INTERVALO_LEITURA_MS = 3_000;
const ESPERA_MAXIMA_MS = 30_000;
const MAX_FALHAS = 3;

let ultimoValorValido = null;
let ventiladorLigado = false;
let falhasConsecutivas = 0;
let temporizador = null;
let encerrando = false;

function lerTemperatura() {
  // Simula falhas ocasionais e leituras entre 15 °C e 40 °C.
  if (Math.random() < 0.1) {
    return Number.NaN;
  }

  return 15 + Math.random() * 25;
}

function definirVentilador(ligado) {
  if (ventiladorLigado === ligado) return;

  ventiladorLigado = ligado;
  console.log(`Ventilador ${ligado ? 'ligado' : 'desligado'}.`);
}

function agendarLeitura(atrasoMs) {
  if (!encerrando) {
    temporizador = setTimeout(processarLeitura, atrasoMs);
  }
}

function processarLeitura() {
  temporizador = null;
  if (encerrando) return;

  const leitura = lerTemperatura();

  if (!Number.isFinite(leitura) || leitura < -50 || leitura > 100) {
    falhasConsecutivas += 1;
    console.error(`Leitura inválida (${falhasConsecutivas} falha(s) consecutiva(s)).`);

    if (falhasConsecutivas >= MAX_FALHAS) {
      definirVentilador(false);
    }

    const esperaMs = Math.min(
      INTERVALO_LEITURA_MS * 2 ** falhasConsecutivas,
      ESPERA_MAXIMA_MS,
    );
    agendarLeitura(esperaMs);
    return;
  }

  falhasConsecutivas = 0;
  ultimoValorValido = leitura;
  console.log(`Temperatura: ${leitura.toFixed(1)} °C`);

  if (leitura > 30) {
    definirVentilador(true);
  } else if (leitura < 27) {
    definirVentilador(false);
  }

  agendarLeitura(INTERVALO_LEITURA_MS);
}

function encerrar(sinal) {
  if (encerrando) return;
  encerrando = true;

  if (temporizador !== null) {
    clearTimeout(temporizador);
    temporizador = null;
  }

  definirVentilador(false);
  console.log(`Encerrando (${sinal}). Última temperatura válida: ${
    ultimoValorValido === null ? 'nenhuma' : `${ultimoValorValido.toFixed(1)} °C`
  }`);
}

process.on('SIGINT', () => encerrar('SIGINT'));
process.on('SIGTERM', () => encerrar('SIGTERM'));

agendarLeitura(0);
```