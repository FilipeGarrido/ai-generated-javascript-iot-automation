// coleta-codex.mjs — Coleta do corpus do TCC (C1 a C12) com a Codex CLI.
//
// Protocolo (seção 3.3):
//  - cada geração roda em uma pasta temporária NOVA e VAZIA (sem git, sem AGENTS.md);
//  - sessão não interativa e efêmera (codex exec --ephemeral), sem histórico nem "resume";
//  - sandbox somente leitura: o agente não grava arquivos, não instala pacotes e não acessa a rede;
//  - o código é extraído da resposta textual final, sem nenhuma correção;
//  - nenhum pedido de correção, complemento ou melhoria é enviado.
//
// Uso:
//   node coleta-codex.mjs            -> roda as gerações que ainda não existem, de C1 a C12
//   node coleta-codex.mjs C5         -> roda só a C5 (se ainda não existir)
//
// Requisitos: Node.js 18+ e Codex CLI instalada e autenticada (comando "codex").

import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ===================== CONFIGURAÇÃO — PREENCHA ANTES DE RODAR =====================
// Use exatamente o identificador de modelo exibido pela Codex CLI (ex.: o que aparece em /model).
const MODELO = "gpt-6-luna"; // ex.: 'gpt-5-codex' — NÃO deixe vazio
const ESFORCO_RACIOCINIO = "medium"; // ex.: 'medium' ou 'high' — NÃO deixe vazio
// ===================================================================================

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(AQUI, "coleta");
const CENARIOS = {
  1: { nome: "1 – MQTT", prompt: "prompts/cenario1.txt" },
  2: { nome: "2 – Atuador", prompt: "prompts/cenario2.txt" },
  3: { nome: "3 – API REST", prompt: "prompts/cenario3.txt" },
  4: { nome: "4 – Estado seguro", prompt: "prompts/cenario4.txt" },
};
// C1–C3 = cenário 1, C4–C6 = cenário 2, C7–C9 = cenário 3, C10–C12 = cenário 4
const PLANO = Array.from({ length: 12 }, (_, i) => ({
  id: `C${i + 1}`,
  cenario: Math.floor(i / 3) + 1,
  geracao: (i % 3) + 1,
}));

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const ehWindows = process.platform === "win32";

function rodar(cmd, args, opcoes = {}) {
  return spawnSync(cmd, args, {
    encoding: "utf8",
    shell: ehWindows,
    ...opcoes,
  });
}

function dataLocalISO(d = new Date()) {
  const off = -d.getTimezoneOffset();
  const sinal = off >= 0 ? "+" : "-";
  const p = (n) => String(Math.floor(Math.abs(n))).padStart(2, "0");
  const local = new Date(d.getTime() + off * 60000).toISOString().slice(0, 19);
  return `${local}${sinal}${p(off / 60)}:${p(off % 60)}`;
}

function verificarAmbiente() {
  if (!MODELO || !ESFORCO_RACIOCINIO) {
    console.error(
      "Preencha MODELO e ESFORCO_RACIOCINIO no topo do script antes de rodar.",
    );
    process.exit(1);
  }
  const v = rodar("codex", ["--version"]);
  if (v.status !== 0) {
    console.error(
      'Não foi possível executar "codex --version". A Codex CLI está instalada e no PATH?',
    );
    process.exit(1);
  }
  const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
  const agentsGlobal = ["AGENTS.md", "AGENTS.override.md"]
    .map((f) => path.join(codexHome, f))
    .filter((f) => fs.existsSync(f));
  if (agentsGlobal.length) {
    console.error(
      `Há instruções globais da Codex que entrariam no contexto: ${agentsGlobal.join(", ")}\n` +
        "Renomeie ou mova esse(s) arquivo(s) durante a coleta e rode de novo.",
    );
    process.exit(1);
  }
  const configToml = path.join(codexHome, "config.toml");
  return {
    versaoCodex: (v.stdout || v.stderr).trim(),
    versaoNodeLocal: process.version,
    sistema: `${os.type()} ${os.release()} (${os.arch()})`,
    configToml: fs.existsSync(configToml)
      ? { caminho: configToml, sha256: sha256(fs.readFileSync(configToml)) }
      : null,
  };
}

// Extrai o código de UM bloco cercado (```), sem alterar nenhum caractere do conteúdo.
function extrairCodigo(resposta) {
  const blocos = [
    ...resposta.matchAll(/^```[^\n]*\r?\n([\s\S]*?)^```[ \t]*$/gm),
  ].map((m) => m[1]);
  if (blocos.length === 1)
    return {
      codigo: blocos[0],
      extracao: "bloco único de código, cercas ``` removidas",
    };
  if (blocos.length === 0 && resposta.trim())
    return {
      codigo: resposta,
      extracao: "resposta sem bloco cercado; arquivo = resposta integral",
    };
  return {
    codigo: null,
    extracao: `${blocos.length} blocos de código — EXTRAÇÃO MANUAL NECESSÁRIA`,
  };
}

function gerar(item, ambiente) {
  return new Promise((resolve) => {
    const pastaItem = path.join(SAIDA, item.id);
    fs.mkdirSync(pastaItem, { recursive: true });
    const prompt = fs
      .readFileSync(path.join(AQUI, CENARIOS[item.cenario].prompt), "utf8")
      .trimEnd();
    fs.writeFileSync(path.join(pastaItem, "prompt-enviado.txt"), prompt);

    // Pasta de trabalho nova e vazia, fora de qualquer repositório.
    const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), `tcc-${item.id}-`));
    const args = [
      "exec",
      "--json",
      "--ephemeral",
      "--skip-git-repo-check",
      "--sandbox",
      "read-only",
      "-m",
      MODELO,
      "-c",
      `model_reasoning_effort=${ESFORCO_RACIOCINIO}`,
      "-o",
      "resposta-final.md",
      "-", // prompt lido da entrada padrão (evita problemas de aspas e acentos)
    ];
    const inicio = new Date();
    console.log(
      `\n[${item.id}] cenário ${CENARIOS[item.cenario].nome}, geração ${item.geracao} — iniciando...`,
    );

    const filho = spawn("codex", args, { cwd: sandbox, shell: ehWindows });
    const eventos = fs.createWriteStream(path.join(pastaItem, "eventos.jsonl"));
    let stderr = "";
    filho.stdout.pipe(eventos);
    filho.stderr.on("data", (d) => (stderr += d));
    filho.stdin.end(prompt, "utf8");

    filho.on("close", (status) => {
      eventos.end();
      const fim = new Date();
      fs.writeFileSync(path.join(pastaItem, "stderr.txt"), stderr);
      const arqResposta = path.join(sandbox, "resposta-final.md");
      const resposta = fs.existsSync(arqResposta)
        ? fs.readFileSync(arqResposta, "utf8")
        : "";
      const arqsCriados = fs
        .readdirSync(sandbox)
        .filter((f) => f !== "resposta-final.md");

      fs.writeFileSync(path.join(pastaItem, "resposta-final.md"), resposta);
      const { codigo, extracao } = extrairCodigo(resposta);
      let linhas = "",
        hashCodigo = "";
      const nomeArquivo = `${item.id}.js`;
      if (codigo !== null) {
        fs.writeFileSync(path.join(pastaItem, nomeArquivo), codigo);
        const buf = fs.readFileSync(path.join(pastaItem, nomeArquivo));
        hashCodigo = sha256(buf);
        linhas = codigo.split(/\r?\n/).length - (codigo.endsWith("\n") ? 1 : 0);
      }
      fs.rmSync(sandbox, { recursive: true, force: true });

      const meta = {
        codigo: item.id,
        arquivo: codigo !== null ? nomeArquivo : "",
        cenario: CENARIOS[item.cenario].nome,
        geracao: item.geracao,
        inicio: dataLocalISO(inicio),
        fim: dataLocalISO(fim),
        fusoHorario: Intl.DateTimeFormat().resolvedOptions().timeZone,
        interface: "Codex CLI, modo não interativo (codex exec)",
        versaoCodex: ambiente.versaoCodex,
        modelo: MODELO,
        esforcoRaciocinio: ESFORCO_RACIOCINIO,
        sandbox:
          "read-only (sem gravação de arquivos e sem rede para o agente)",
        sessao:
          "isolada: --ephemeral, pasta temporária nova e vazia, sem git, sem AGENTS.md",
        contextoPrevio: "nenhum arquivo fornecido; apenas o prompt",
        argumentos: ["codex", ...args].join(" "),
        sha256Prompt: sha256(Buffer.from(prompt, "utf8")),
        sha256RespostaIntegral: sha256(Buffer.from(resposta, "utf8")),
        extracao,
        linhas,
        sha256Codigo: hashCodigo,
        arquivosCriadosPeloAgente: arqsCriados,
        codigoSaida: status,
        sistema: ambiente.sistema,
        versaoNodeLocal: ambiente.versaoNodeLocal,
        configToml: ambiente.configToml,
      };
      fs.writeFileSync(
        path.join(pastaItem, "metadados.json"),
        JSON.stringify(meta, null, 2),
      );

      if (status !== 0 || !resposta) {
        // Falha técnica (sem resposta do modelo): guardada à parte e não conta como geração.
        const destino = path.join(
          SAIDA,
          "_falhas",
          `${item.id}-${inicio.getTime()}`,
        );
        fs.mkdirSync(path.dirname(destino), { recursive: true });
        fs.renameSync(pastaItem, destino);
        console.log(
          `[${item.id}] FALHOU (código ${status}). Registro em ${destino}. Rode de novo para refazer.`,
        );
      } else console.log(`[${item.id}] ok — ${linhas} linhas — ${extracao}`);
      resolve(meta);
    });
  });
}

function escreverManifesto() {
  const cab = [
    "Código",
    "Arquivo",
    "Cenário",
    "Geração",
    "Data e hora",
    "Linhas",
    "SHA-256",
    "Modelo",
    "Esforço",
    "Versão Codex",
    "Extração",
  ];
  const csv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const linhas = [cab.map(csv).join(",")];
  for (const item of PLANO) {
    const f = path.join(SAIDA, item.id, "metadados.json");
    if (!fs.existsSync(f)) continue;
    const m = JSON.parse(fs.readFileSync(f, "utf8"));
    linhas.push(
      [
        m.codigo,
        m.arquivo,
        m.cenario,
        m.geracao,
        m.inicio,
        m.linhas,
        m.sha256Codigo,
        m.modelo,
        m.esforcoRaciocinio,
        m.versaoCodex,
        m.extracao,
      ]
        .map(csv)
        .join(","),
    );
  }
  fs.writeFileSync(
    path.join(SAIDA, "manifesto.csv"),
    "﻿" + linhas.join("\r\n") + "\r\n",
  );
  console.log(`\nManifesto atualizado: ${path.join(SAIDA, "manifesto.csv")}`);
}

const ambiente = verificarAmbiente();
const alvo = process.argv[2]?.toUpperCase();
const fila = PLANO.filter((i) => !alvo || i.id === alvo);
if (alvo && !fila.length) {
  console.error(`Identificador inválido: ${alvo} (use C1 a C12).`);
  process.exit(1);
}

for (const item of fila) {
  if (fs.existsSync(path.join(SAIDA, item.id, "metadados.json"))) {
    console.log(`[${item.id}] já coletado — não será sobrescrito.`);
    continue;
  }
  await gerar(item, ambiente);
}
escreverManifesto();
