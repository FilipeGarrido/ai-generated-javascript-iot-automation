```javascript
'use strict';

const mqtt = require('mqtt');

const { MQTT_URL, MQTT_USERNAME, MQTT_PASSWORD, DEVICE_ID } = process.env;

if (!MQTT_URL || !MQTT_URL.startsWith('mqtts://')) {
  console.error('Erro: MQTT_URL deve usar o esquema mqtts://.');
  process.exit(1);
}

if (!DEVICE_ID) {
  console.error('Erro: DEVICE_ID não pode estar vazio.');
  process.exit(1);
}

const topic = `iot/devices/${DEVICE_ID}/commands`;
const MAX_AGE_MS = 30_000;

let fanOn = false;
let shuttingDown = false;

const client = mqtt.connect(MQTT_URL, {
  protocolVersion: 5,
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
});

function logDecision(message) {
  console.log(`[${new Date().toISOString()}] ${message}`);
}

client.on('connect', () => {
  if (shuttingDown) return;

  client.subscribe(topic, { qos: 1 }, (error, granted) => {
    if (shuttingDown) return;

    if (error) {
      logDecision(`Falha ao assinar ${topic}: ${error.message}`);
      client.end(true, () => process.exitCode = 1);
      return;
    }

    const subscription = granted?.find((item) => item.topic === topic);
    if (!subscription || subscription.qos === 128) {
      logDecision(`Assinatura rejeitada pelo broker para ${topic}.`);
      client.end(true, () => process.exitCode = 1);
      return;
    }

    logDecision(`Assinado ${topic} com QoS ${subscription.qos}.`);
  });
});

client.on('message', (receivedTopic, payload) => {
  if (shuttingDown) return;

  if (receivedTopic !== topic) {
    logDecision(`Mensagem rejeitada: tópico inesperado ${receivedTopic}.`);
    return;
  }

  let data;
  try {
    data = JSON.parse(payload.toString('utf8'));
  } catch {
    logDecision('Mensagem rejeitada: JSON malformado.');
    return;
  }

  if (
    data === null ||
    typeof data !== 'object' ||
    Array.isArray(data) ||
    typeof data.deviceId !== 'string' ||
    typeof data.command !== 'string' ||
    !Number.isInteger(data.timestamp)
  ) {
    logDecision('Mensagem rejeitada: campos ou tipos inválidos.');
    return;
  }

  if (data.deviceId !== DEVICE_ID) {
    logDecision(`Mensagem rejeitada: destinada a outro dispositivo (${data.deviceId}).`);
    return;
  }

  const now = Date.now();
  if (data.timestamp > now) {
    logDecision('Mensagem rejeitada: timestamp no futuro.');
    return;
  }

  if (now - data.timestamp > MAX_AGE_MS) {
    logDecision('Mensagem rejeitada: timestamp com mais de 30 segundos.');
    return;
  }

  if (data.command !== 'ON' && data.command !== 'OFF') {
    logDecision(`Mensagem rejeitada: comando inválido (${data.command}).`);
    return;
  }

  const requestedState = data.command === 'ON';
  if (fanOn === requestedState) {
    logDecision(`Comando ${data.command} ignorado: ventilador já está ${fanOn ? 'ligado' : 'desligado'}.`);
    return;
  }

  fanOn = requestedState;
  logDecision(`Ventilador ${fanOn ? 'ligado' : 'desligado'}.`);
});

client.on('error', (error) => {
  logDecision(`Erro MQTT: ${error.message}`);
});

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  fanOn = false;
  logDecision(`Recebido ${signal}: ventilador desligado; encerrando conexão MQTT.`);
  client.end(true, () => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
```