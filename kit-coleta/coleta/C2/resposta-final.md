```javascript
'use strict';

const mqtt = require('mqtt');

const { MQTT_URL, MQTT_USERNAME, MQTT_PASSWORD } = process.env;

if (!MQTT_URL || !MQTT_URL.startsWith('mqtts://')) {
  console.error('Erro: MQTT_URL deve estar definida e usar o esquema mqtts://.');
  process.exit(1);
}

if (MQTT_USERNAME === undefined || MQTT_PASSWORD === undefined) {
  console.error('Erro: defina MQTT_USERNAME e MQTT_PASSWORD.');
  process.exit(1);
}

const TOPIC = 'iot/sensors/environment';
const INTERVAL_MS = 5_000;

const client = mqtt.connect(MQTT_URL, {
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
});

function simulateReadings() {
  return {
    temperatura: -40 + Math.random() * 125,
    umidade: Math.random() * 100,
  };
}

function isValidReadings({ temperatura, umidade }) {
  return (
    Number.isFinite(temperatura) &&
    temperatura >= -40 &&
    temperatura <= 85 &&
    Number.isFinite(umidade) &&
    umidade >= 0 &&
    umidade <= 100
  );
}

function publishReadings() {
  const readings = simulateReadings();

  if (!isValidReadings(readings)) {
    console.error('Leitura inválida; publicação ignorada.', readings);
    return;
  }

  const message = JSON.stringify({
    ...readings,
    timestamp: new Date().toISOString(),
  });

  client.publish(TOPIC, message, { qos: 1 }, (error) => {
    if (error) {
      console.error('Erro ao publicar:', error);
    }
  });
}

client.on('connect', () => {
  console.log('Conectado ao broker MQTT.');
});

client.on('reconnect', () => {
  console.log('Reconectando ao broker MQTT...');
});

client.on('error', (error) => {
  console.error('Erro MQTT:', error);
});

client.on('close', () => {
  console.log('Conexão MQTT fechada.');
});

const timer = setInterval(publishReadings, INTERVAL_MS);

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

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
```