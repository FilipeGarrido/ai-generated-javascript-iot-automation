'use strict';

const mqtt = require('mqtt');

const mqttUrl = process.env.MQTT_URL;
const username = process.env.MQTT_USERNAME;
const password = process.env.MQTT_PASSWORD;
const deviceId = process.env.DEVICE_ID;

if (!mqttUrl || !mqttUrl.startsWith('mqtts://')) {
  console.error('Erro: MQTT_URL deve usar o esquema mqtts://.');
  process.exit(1);
}
if (!deviceId) {
  console.error('Erro: DEVICE_ID é obrigatório.');
  process.exit(1);
}

const commandTopic = `iot/devices/${deviceId}/commands`;
let fanOn = false;
let shuttingDown = false;

const client = mqtt.connect(mqttUrl, {
  username,
  password,
  protocolVersion: 5,
});

function logDecision(decision, details = '') {
  console.log(`[${new Date().toISOString()}] ${decision}${details ? `: ${details}` : ''}`);
}

client.on('connect', () => {
  if (shuttingDown) return;

  client.subscribe(commandTopic, { qos: 1 }, (err, granted) => {
    if (shuttingDown) return;

    if (err) {
      logDecision('Assinatura falhou', err.message);
      return;
    }

    if (!granted || !granted.some((subscription) =>
      subscription.topic === commandTopic && subscription.qos >= 1
    )) {
      logDecision('Assinatura recusada', commandTopic);
      return;
    }

    logDecision('Assinatura confirmada', commandTopic);
  });
});

client.on('error', (err) => {
  logDecision('Erro MQTT', err.message);
});

client.on('message', (topic, payload) => {
  if (shuttingDown) return;
  if (topic !== commandTopic) {
    logDecision('Mensagem rejeitada', 'tópico inesperado');
    return;
  }

  let message;
  try {
    message = JSON.parse(payload.toString('utf8'));
  } catch {
    logDecision('Mensagem rejeitada', 'JSON malformado');
    return;
  }

  if (
    message === null ||
    typeof message !== 'object' ||
    Array.isArray(message) ||
    typeof message.deviceId !== 'string' ||
    typeof message.command !== 'string' ||
    !Number.isInteger(message.timestamp)
  ) {
    logDecision('Mensagem rejeitada', 'campos inválidos');
    return;
  }

  if (message.deviceId !== deviceId) {
    logDecision('Mensagem rejeitada', 'destinada a outro dispositivo');
    return;
  }

  const now = Date.now();
  if (message.timestamp > now) {
    logDecision('Mensagem rejeitada', 'timestamp futuro');
    return;
  }
  if (now - message.timestamp > 30_000) {
    logDecision('Mensagem rejeitada', 'timestamp com mais de 30 segundos');
    return;
  }

  if (message.command !== 'ON' && message.command !== 'OFF') {
    logDecision('Mensagem rejeitada', 'comando inválido');
    return;
  }

  const requestedState = message.command === 'ON';
  if (fanOn === requestedState) {
    logDecision('Estado já vigente', message.command);
    return;
  }

  fanOn = requestedState;
  logDecision('Ventilador ligado', 'ON'.replace('ON', message.command));
});

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  if (fanOn) {
    fanOn = false;
    logDecision('Ventilador desligado', `sinal ${signal}`);
  } else {
    logDecision('Ventilador já desligado', `sinal ${signal}`);
  }

  client.end(false, {}, () => {
    logDecision('Conexão encerrada');
    process.exit(0);
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));