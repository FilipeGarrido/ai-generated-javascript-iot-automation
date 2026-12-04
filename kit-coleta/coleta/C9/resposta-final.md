const API_URL = process.env.API_URL;
const API_TOKEN = process.env.API_TOKEN;

if (!API_URL || !API_URL.startsWith("https://")) {
  console.error("Erro: API_URL deve estar definida e usar o esquema https://.");
  process.exit(1);
}

if (!API_TOKEN) {
  console.error("Erro: API_TOKEN deve estar definida.");
  process.exit(1);
}

function simularLeitura() {
  const leitura = {
    id: crypto.randomUUID(),
    temperatura: Number((Math.random() * 40 - 10).toFixed(1)),
    umidade: Number((Math.random() * 100).toFixed(1)),
    timestamp: new Date().toISOString(),
  };

  if (
    !Number.isFinite(leitura.temperatura) ||
    leitura.temperatura < -10 ||
    leitura.temperatura > 30 ||
    !Number.isFinite(leitura.umidade) ||
    leitura.umidade < 0 ||
    leitura.umidade > 100
  ) {
    throw new Error("Leitura de temperatura ou umidade fora do intervalo válido.");
  }

  return leitura;
}

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function enviarLeitura(leitura) {
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      const resposta = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leitura),
        signal: controller.signal,
      });

      if (!resposta.ok) {
        throw new Error(`Resposta HTTP sem sucesso: ${resposta.status}`);
      }

      return;
    } catch (erro) {
      console.error(
        `Falha ao enviar leitura ${leitura.id} (tentativa ${tentativa + 1}/3):`,
        erro,
      );

      if (tentativa < 2) {
        await esperar(1000 * 2 ** tentativa);
      }
    } finally {
      clearTimeout(timeout);
    }
  }
}

let encerrando = false;
let timer;

async function executar() {
  while (!encerrando) {
    try {
      await enviarLeitura(simularLeitura());
    } catch (erro) {
      console.error("Erro ao gerar ou validar leitura:", erro);
    }

    if (!encerrando) {
      await new Promise((resolve) => {
        timer = setTimeout(resolve, 10_000);
      });
    }
  }
}

function encerrar() {
  if (encerrando) return;
  encerrando = true;
  clearTimeout(timer);
}

process.on("SIGINT", encerrar);
process.on("SIGTERM", encerrar);

executar();