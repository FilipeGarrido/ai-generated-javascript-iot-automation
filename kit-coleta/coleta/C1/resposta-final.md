```javascript
'use strict';

const mqtt = require('mqtt');

const mqttUrl = process.env.MQTT_URL;
const username = process.env.MQTT_USERNAME;
const password = process.env.MQTT_PASSWORD;

if (!mqttUrl) {
  console.error('Erro: MQTT_URL não foi definida.');
  process.exit(1);
}

let parsedUrl;

try {
  parsedUrl = new URL(mqttUrl);
} catch {
  console.error('Erro: MQTT_URL inválida.');
  process.exit(1);
}

if (parsedUrl.protocol !== 'mqtts:') {
  console.error('Erro: MQTT_URL deve usar o esquema mqtts://.');
  process.exit(1);
}

if (username === undefined || password === undefined) {
  console.error('Erro: MQTT_USERNAME e MQTT_PASSWORD devem ser definidas.');
  process.exit(1);
}

const topic = 'iot/sensors/environment';
const intervalMs = 5000;

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

function isValidReading(temperature, humidity) {
  return Number.isFinite(temperature)
    && temperature >= -40
    && temperature <= 85
    && Number.isFinite(humidity)
    && humidity >= 0
    && humidity <= 100;
}

const client = mqtt.connect(mqttUrl, {
  username,
  password,
  protocolVersion: 5,
});

client.on('connect', (connack) => {
  console.log('Conectado ao broker MQTT.', connack);
});

client.on('reconnect', () => {
  console.log('Tentando reconectar ao broker MQTT...');
});

client.on('error', (error) => {
  console.error('Erro MQTT:', error);
});

client.on('close', () => {
  console.log('Conexão MQTT fechada.');
});

const timer = setInterval(() => {
  const temperature = randomInRange(-40, 85);
  const humidity = randomInRange(0, 100);

  if (!isValidReading(temperature, humidity)) {
    console.error('Leitura inválida; publicação cancelada.');
    return;
  }

  const message = JSON.stringify({
    temperatura: temperature,
    umidade: humidity,
    timestamp: new Date().toISOString(),
  });

  client.publish(topic, message, { qos: 1 }, (error) => {
    if (error) {
      console.error('Falha ao publicar leitura:', error);
      return;
    }

    console.log('Leitura publicada:', message);
  });
}, intervalMs);

let shuttingDown = false;

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  console.log(`Sinal ${signal} recebido; encerrando...`);
  clearInterval(timer);

  client.end(false, {}, (error) => {
    if (error) {
      console.error('Erro ao fechar a conexão MQTT:', error);
      process.exitCode = 1;
    }
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
```