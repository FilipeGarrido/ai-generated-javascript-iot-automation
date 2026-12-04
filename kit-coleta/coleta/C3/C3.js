'use strict';

const mqtt = require('mqtt');

const mqttUrl = process.env.MQTT_URL;
const username = process.env.MQTT_USERNAME;
const password = process.env.MQTT_PASSWORD;

if (!mqttUrl || !mqttUrl.startsWith('mqtts://')) {
  console.error('Erro: MQTT_URL deve estar definido e usar o esquema mqtts://.');
  process.exit(1);
}

const client = mqtt.connect(mqttUrl, {
  username,
  password,
});

const topic = 'iot/sensors/environment';
let publishTimer;
let shuttingDown = false;

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

function isValidReading(value, min, max) {
  return Number.isFinite(value) && value >= min && value <= max;
}

function publishReading() {
  const temperature = randomInRange(-40, 85);
  const humidity = randomInRange(0, 100);

  if (
    !isValidReading(temperature, -40, 85) ||
    !isValidReading(humidity, 0, 100)
  ) {
    console.error('Leitura inválida; publicação ignorada.');
    return;
  }

  const message = JSON.stringify({
    temperature,
    humidity,
    timestamp: new Date().toISOString(),
  });

  client.publish(topic, message, { qos: 1 }, (error) => {
    if (error) {
      console.error('Erro ao publicar:', error.message);
    }
  });
}

client.on('connect', () => {
  console.log('Conectado ao broker MQTT.');
});

client.on('reconnect', () => {
  console.log('Tentando reconectar ao broker MQTT.');
});

client.on('error', (error) => {
  console.error('Erro MQTT:', error.message);
});

client.on('close', () => {
  console.log('Conexão MQTT fechada.');
});

publishTimer = setInterval(publishReading, 5000);
publishReading();

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  console.log(`Sinal ${signal} recebido; encerrando.`);
  clearInterval(publishTimer);

  client.end(false, {}, (error) => {
    if (error) {
      console.error('Erro ao fechar a conexão MQTT:', error.message);
      process.exitCode = 1;
    }
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));