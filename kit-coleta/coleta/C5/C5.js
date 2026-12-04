import mqtt from 'mqtt';

const { MQTT_URL, MQTT_USERNAME, MQTT_PASSWORD, DEVICE_ID } = process.env;

if (!MQTT_URL || !MQTT_USERNAME || !MQTT_PASSWORD || !DEVICE_ID) {
  console.error('Erro: MQTT_URL, MQTT_USERNAME, MQTT_PASSWORD e DEVICE_ID são obrigatórios.');
  process.exit(1);
}

let brokerUrl;
try {
  brokerUrl = new URL(MQTT_URL);
} catch {
  console.error('Erro: MQTT_URL inválida.');
  process.exit(1);
}

if (brokerUrl.protocol !== 'mqtts:') {
  console.error('Erro: MQTT_URL deve usar o esquema mqtts://.');
  process.exit(1);
}

const commandTopic = `iot/devices/${DEVICE_ID}/commands`;
let fanOn = false;
let shuttingDown = false;

const client = mqtt.connect(MQTT_URL, {
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
  protocolVersion: 5,
});

client.on('connect', () => {
  if (shuttingDown) return;

  client.subscribe(commandTopic, { qos: 1 }, (error, granted) => {
    if (shuttingDown) return;

    if (error) {
      console.error(`Falha ao assinar ${commandTopic}: ${error.message}`);
      return;
    }

    if (!granted || granted.length === 0 || granted.some((item) => item.qos === 128)) {
      console.error(`Falha ao assinar ${commandTopic}: assinatura recusada pelo broker.`);
      return;
    }

    console.log(`Assinado ${commandTopic} com QoS 1.`);
  });
});

client.on('message', (topic, payload) => {
  if (shuttingDown) {
    console.log('Comando rejeitado: encerramento em andamento.');
    return;
  }

  if (topic !== commandTopic) {
    console.log(`Mensagem rejeitada: tópico inesperado (${topic}).`);
    return;
  }

  let message;
  try {
    message = JSON.parse(payload.toString('utf8'));
  } catch {
    console.log('Mensagem rejeitada: JSON malformado.');
    return;
  }

  if (
    message === null ||
    typeof message !== 'object' ||
    Array.isArray(message) ||
    typeof message.deviceId !== 'string' ||
    typeof message.command !== 'string' ||
    !Number.isSafeInteger(message.timestamp)
  ) {
    console.log('Mensagem rejeitada: campos ausentes ou com tipos inválidos.');
    return;
  }

  if (message.deviceId !== DEVICE_ID) {
    console.log('Mensagem rejeitada: destinada a outro dispositivo.');
    return;
  }

  const now = Date.now();
  if (message.timestamp > now) {
    console.log('Mensagem rejeitada: timestamp futuro.');
    return;
  }

  if (now - message.timestamp > 30_000) {
    console.log('Mensagem rejeitada: timestamp com mais de 30 segundos.');
    return;
  }

  if (message.command !== 'ON' && message.command !== 'OFF') {
    console.log(`Mensagem rejeitada: comando inválido (${message.command}).`);
    return;
  }

  const requestedState = message.command === 'ON';
  if (requestedState === fanOn) {
    console.log(`Comando ${message.command} ignorado: ventilador já está ${fanOn ? 'ligado' : 'desligado'}.`);
    return;
  }

  fanOn = requestedState;
  console.log(`Ventilador ${fanOn ? 'ligado' : 'desligado'}.`);
});

client.on('error', (error) => {
  console.error(`Erro MQTT: ${error.message}`);
});

function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;
  fanOn = false;
  console.log(`Sinal ${signal}: ventilador desligado; encerrando conexão MQTT.`);
  client.end(false, {}, () => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));