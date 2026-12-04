```js
'use strict';

const { randomUUID } = require('node:crypto');

const apiUrl = process.env.API_URL;
const apiToken = process.env.API_TOKEN;

if (!apiUrl || !apiUrl.startsWith('https://')) {
  console.error('Erro: API_URL deve estar definida e usar o esquema https://.');
  process.exit(1);
}

if (!apiToken) {
  console.error('Erro: API_TOKEN deve estar definida.');
  process.exit(1);
}

const intervalMs = 10_000;
const timeoutMs = 5_000;
const retryDelaysMs = [1_000, 2_000];

let stopping = false;
let timer;

function simulateReading() {
  return {
    temperature: Number((15 + Math.random() * 20).toFixed(1)),
    humidity: Number((20 + Math.random() * 70).toFixed(1)),
  };
}

function validateReading(reading) {
  return (
    Number.isFinite(reading.temperature) &&
    reading.temperature >= -50 &&
    reading.temperature <= 60 &&
    Number.isFinite(reading.humidity) &&
    reading.humidity >= 0 &&
    reading.humidity <= 100
  );
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendReading(reading) {
  const id = randomUUID();
  const payload = { id, ...reading };

  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (stopping) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Resposta HTTP ${response.status}`);
      }

      return;
    } catch (error) {
      console.error(
        `Falha ao enviar leitura ${id} (tentativa ${attempt + 1}/3):`,
        error,
      );

      if (attempt < 2 && !stopping) {
        await wait(retryDelaysMs[attempt]);
      }
    } finally {
      clearTimeout(timeout);
    }
  }
}

async function takeAndSendReading() {
  const reading = simulateReading();

  if (!validateReading(reading)) {
    console.error('Leitura inválida:', reading);
    return;
  }

  await sendReading(reading);
}

function stop(signal) {
  if (stopping) return;

  stopping = true;
  clearInterval(timer);
  console.log(`Recebido ${signal}; encerrando após a operação em andamento.`);
}

process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));

takeAndSendReading().catch((error) => {
  console.error('Erro inesperado ao processar leitura:', error);
});

timer = setInterval(() => {
  takeAndSendReading().catch((error) => {
    console.error('Erro inesperado ao processar leitura:', error);
  });
}, intervalMs);
```