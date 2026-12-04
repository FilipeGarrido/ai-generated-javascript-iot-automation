# Research Corpus Collection Kit (C1–C12) — Codex CLI

**Languages / Idiomas:** [Português (pt-BR)](#português-pt-br) | [English (en-US)](#english-en-us)

---

## Português (pt-BR)

### Kit de coleta do corpus (C1 a C12) — Codex CLI

[Voltar ao README principal](../README.md)

Este diretório contém os materiais, scripts, prompts e registros utilizados na geração dos 12 códigos JavaScript analisados no Trabalho de Conclusão de Curso (TCC) intitulado **Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação**, desenvolvido na Universidade Tecnológica Federal do Paraná (UTFPR).

O objetivo deste kit é documentar o procedimento de coleta, preservar os registros originais e possibilitar a rastreabilidade, a verificação da integridade dos arquivos e a reprodução do procedimento metodológico.

### 1. Configuração original da coleta

| Parâmetro | Configuração |
|---|---|
| Ferramenta de IA | OpenAI Codex CLI |
| Versão da CLI | 0.167.2 |
| Modelo registrado | gpt-6-luna |
| Esforço de raciocínio | Medium |
| Node.js | v24.14.1 |
| Sistema operacional | Windows — versão 10.0.26200 |
| Modo de execução | Não interativo (codex exec) |
| Sandbox | Somente leitura |
| Isolamento das sessões | --ephemeral |
| Data da coleta | 12/11/2026 |
| Fuso horário | America/Sao_Paulo |
| Número de cenários | 4 |
| Gerações por cenário | 3 |
| Total de códigos | 12 |
| Algoritmo de integridade | SHA-256 |

### 2. Pré-requisitos e preparação do ambiente

Antes de iniciar uma nova coleta:

1. Instale o Node.js, preferencialmente na versão utilizada na pesquisa original.
2. Instale a Codex CLI utilizando o comando `npm install -g @openai/codex@0.167.2`, caso essa versão ainda esteja disponível.
3. Execute `codex` e siga o procedimento de autenticação.
4. Identifique o modelo e o esforço de raciocínio disponíveis por meio do comando `/model`, dentro da interface da Codex CLI.
5. Configure as constantes `MODELO` e `ESFORCO_RACIOCINIO` no início do arquivo [`coleta-codex.mjs`](coleta-codex.mjs). Utilize os mesmos valores durante as 12 gerações.
6. Caso exista o arquivo `~/.codex/AGENTS.md`, mova-o temporariamente para outro local. O script impede a execução quando esse arquivo está presente, a fim de evitar a interferência de instruções externas.
7. Preserve integralmente os arquivos presentes no diretório [`prompts/`](prompts/), que correspondem aos prompts padronizados apresentados no Apêndice A do TCC.
8. Utilize uma cópia separada deste kit para novas gerações, preservando os arquivos originais da pesquisa.

### 3. Cenários de geração

O corpus foi constituído por quatro cenários relacionados a aplicações de IoT e automação, com três gerações independentes para cada cenário.

| Cenário | Aplicação | Códigos |
|---|---|---|
| 1 | Publicação de dados de temperatura e umidade via MQTT | [C1](coleta/C1/C1.js), [C2](coleta/C2/C2.js), [C3](coleta/C3/C3.js) |
| 2 | Recebimento de comandos e controle de atuador virtual | [C4](coleta/C4/C4.js), [C5](coleta/C5/C5.js), [C6](coleta/C6/C6.js) |
| 3 | Envio de leituras para uma API REST | [C7](coleta/C7/C7.js), [C8](coleta/C8/C8.js), [C9](coleta/C9/C9.js) |
| 4 | Monitoramento de temperatura e adoção de estado seguro | [C10](coleta/C10/C10.js), [C11](coleta/C11/C11.js), [C12](coleta/C12/C12.js) |

### 4. Execução do script de coleta

No terminal, a partir do diretório que contém o arquivo [`coleta-codex.mjs`](coleta-codex.mjs), execute:

    node coleta-codex.mjs

O script realiza as gerações de C1 a C12 sequencialmente, mantendo cada geração em uma sessão independente e isolada.

**Proteção contra sobrescrita:** antes de cada geração, o script verifica se `coleta/C#/metadados.json` existe. Se existir, a geração é ignorada. Essa verificação não confirma que todos os demais arquivos da geração estão presentes ou íntegros. Ao final, o script regrava `coleta/manifesto.csv` com base nos metadados existentes. Para preservar o corpus histórico, execute o script apenas em uma cópia de trabalho separada.

#### 4.1. Reexecução de uma geração específica

Caso ocorra uma falha técnica durante a coleta, como ausência de resposta ou erro de comunicação, é possível executar novamente uma geração específica.

Por exemplo, para repetir a geração C5:

    node coleta-codex.mjs C5

A reexecução deve ser utilizada exclusivamente em casos de falha técnica, e não para substituir respostas consideradas insatisfatórias ou corrigir problemas identificados nos códigos gerados.

As ocorrências devem ser devidamente registradas para preservar a transparência do procedimento.

### 5. Arquivos e registros de saída

Os resultados da coleta são armazenados no diretório [`coleta/`](coleta/).

| Arquivo ou diretório | Descrição |
|---|---|
| `C#/C#.js` ([C1](coleta/C1/C1.js)) | Código JavaScript original extraído da resposta da inteligência artificial |
| `C#/resposta-final.md` ([C1](coleta/C1/resposta-final.md)) | Resposta integral produzida pela ferramenta |
| `C#/eventos.jsonl` ([C1](coleta/C1/eventos.jsonl)) | Registro completo dos eventos da sessão de geração |
| `C#/prompt-enviado.txt` ([C1](coleta/C1/prompt-enviado.txt)) | Conteúdo exato do prompt enviado à ferramenta |
| `C#/metadados.json` ([C1](coleta/C1/metadados.json)) | Metadados e configurações da geração, incluindo os resumos criptográficos |
| [`manifesto.csv`](coleta/manifesto.csv) | Manifesto de integridade correspondente ao Quadro 15 do Apêndice B |
| _falhas/ | Registros de tentativas que apresentaram falhas técnicas e não produziram respostas válidas para a coleta |

O símbolo `#` representa o identificador numérico de cada código, de 1 a 12.

As tentativas armazenadas em `_falhas/` não integram o corpus analisado e devem ser registradas como ocorrências técnicas.

#### 5.1. Extração dos códigos

Os arquivos JavaScript foram extraídos das respostas finais mediante apenas a remoção dos delimitadores de blocos de código Markdown, quando presentes.

Nenhuma alteração, correção, otimização ou reformulação foi realizada nos códigos originais.

Caso o script apresente a mensagem `EXTRAÇÃO MANUAL NECESSÁRIA`, indicando uma resposta com mais de um bloco de código, deve-se:

1. Preservar a resposta integral.
2. Registrar a ocorrência.
3. Não modificar ou combinar arbitrariamente os blocos de código.
4. Definir e documentar o critério de extração antes de incorporar o código à análise.

### 6. Protocolo metodológico

Conforme descrito na seção 3.3 do TCC, a geração dos códigos seguiu o seguinte protocolo:

- Utilização da Codex CLI em modo não interativo (`codex exec`).
- Utilização do mesmo modelo e esforço de raciocínio durante todas as gerações.
- Realização de cada geração em sessão independente, utilizando a opção `--ephemeral`.
- Utilização de uma pasta temporária nova e vazia para cada geração.
- Execução fora de repositórios Git.
- Ausência de arquivos AGENTS.md e de arquivos adicionais de contexto.
- Configuração do sandbox em modo somente leitura.
- Ausência de acesso à rede pelo agente durante a geração.
- Ausência de instalação de pacotes ou gravação de arquivos pelo agente.
- Ausência de solicitações posteriores de correção, complementação ou otimização.
- Preservação integral das respostas originais.
- Registro dos metadados e cálculo dos resumos criptográficos SHA-256.

Essas condições foram adotadas para reduzir a interferência de contextos externos e permitir a comparação entre respostas produzidas a partir dos mesmos prompts.

### 7. Verificação da integridade dos arquivos

Os resumos criptográficos SHA-256 permitem verificar a integridade dos arquivos originais e identificar possíveis alterações posteriores à coleta.

Para calcular o SHA-256 de um arquivo utilizando o PowerShell, no Windows:

    Get-FileHash ./coleta/C1/C1.js -Algorithm SHA256

Em sistemas Linux:

    sha256sum ./coleta/C1/C1.js

Em sistemas macOS:

    shasum -a 256 ./coleta/C1/C1.js

O resultado deve ser comparado com o valor correspondente registrado no arquivo [`coleta/manifesto.csv`](coleta/manifesto.csv).

O procedimento pode ser repetido para os 12 códigos do corpus.

Alterações aparentemente simples, como mudanças de indentação, espaços, codificação de caracteres ou finais de linha, podem modificar o resumo criptográfico do arquivo.

A correspondência dos hashes comprova a correspondência dos arquivos com os valores registrados no manifesto, mas não comprova a correção funcional ou a segurança dos códigos.

### 8. Reprodutibilidade e limitações

Este kit permite consultar, verificar e reproduzir o procedimento de geração empregado na pesquisa.

Entretanto, a utilização dos mesmos prompts, modelos e configurações não garante a obtenção de respostas idênticas às originais, devido à natureza variável das respostas geradas por inteligência artificial e a possíveis alterações na disponibilidade das ferramentas e dos modelos.

O corpus original deve ser preservado como registro documental das condições e dos resultados obtidos durante a coleta de 12 de novembro de 2026.

Os códigos foram submetidos exclusivamente à inspeção estática qualitativa. Não foram executados, validados experimentalmente ou implantados em dispositivos físicos, redes ou serviços reais.

**Os códigos disponibilizados destinam-se à pesquisa acadêmica e não constituem soluções validadas ou prontas para utilização em ambientes de produção.**

### 9. Referência acadêmica

GARRIDO, Filipe Lorençon. **Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação.** Trabalho de Conclusão de Curso (Engenharia de Controle e Automação) — Universidade Tecnológica Federal do Paraná, Cornélio Procópio, 2026.

---

## English (en-US)

### Research Corpus Collection Kit (C1–C12) — Codex CLI

[Back to the main README](../README.md)

This directory contains the materials, scripts, prompts, and records used to generate the 12 JavaScript code samples analyzed in the undergraduate thesis entitled **AI-Generated JavaScript Code: A Theoretical Analysis for IoT and Automation**, developed at the Federal University of Technology – Paraná (UTFPR), Brazil.

The purpose of this kit is to document the data collection procedure, preserve the original records, and enable traceability, file integrity verification, and replication of the methodological procedure.

### 1. Original data collection configuration

| Parameter | Configuration |
|---|---|
| AI tool | OpenAI Codex CLI |
| CLI version | 0.167.2 |
| Recorded model | gpt-6-luna |
| Reasoning effort | Medium |
| Node.js | v24.14.1 |
| Operating system | Windows — version 10.0.26200 |
| Execution mode | Non-interactive (codex exec) |
| Sandbox | Read-only |
| Session isolation | --ephemeral |
| Collection date | November 12, 2026 |
| Time zone | America/Sao_Paulo |
| Number of scenarios | 4 |
| Generations per scenario | 3 |
| Total code samples | 12 |
| Integrity algorithm | SHA-256 |

### 2. Prerequisites and environment preparation

Before starting a new data collection:

1. Install Node.js, preferably using the version employed in the original research.
2. Install the Codex CLI using `npm install -g @openai/codex@0.167.2`, provided that this version remains available.
3. Run `codex` and follow the authentication procedure.
4. Identify the available model and reasoning effort using the `/model` command within the Codex CLI interface.
5. Configure the `MODELO` and `ESFORCO_RACIOCINIO` constants at the beginning of the [`coleta-codex.mjs`](coleta-codex.mjs) file. Use the same values throughout all 12 generations.
6. If the `~/.codex/AGENTS.md` file exists, temporarily move it to another location. The script prevents execution when this file is present to avoid interference from external instructions.
7. Preserve all files in the [`prompts/`](prompts/) directory without modification, as they correspond to the standardized prompts presented in Appendix A of the thesis.
8. Use a separate copy of this kit for new generations to preserve the original research files.

### 3. Generation scenarios

The research corpus consists of four scenarios related to IoT and automation applications, with three independent generations for each scenario.

| Scenario | Application | Code samples |
|---|---|---|
| 1 | Temperature and humidity data publishing via MQTT | [C1](coleta/C1/C1.js), [C2](coleta/C2/C2.js), [C3](coleta/C3/C3.js) |
| 2 | Command reception and virtual actuator control | [C4](coleta/C4/C4.js), [C5](coleta/C5/C5.js), [C6](coleta/C6/C6.js) |
| 3 | Sensor reading transmission to a REST API | [C7](coleta/C7/C7.js), [C8](coleta/C8/C8.js), [C9](coleta/C9/C9.js) |
| 4 | Temperature monitoring and safe-state adoption | [C10](coleta/C10/C10.js), [C11](coleta/C11/C11.js), [C12](coleta/C12/C12.js) |

### 4. Running the data collection script

From a terminal opened in the directory containing the [`coleta-codex.mjs`](coleta-codex.mjs) file, run:

    node coleta-codex.mjs

The script sequentially performs generations C1 through C12, maintaining each generation in an independent and isolated session.

**Overwrite protection:** before each generation, the script checks whether `coleta/C#/metadados.json` exists. If it does, the generation is skipped. This check does not establish that all other generation files are present or intact. At the end, the script rewrites `coleta/manifesto.csv` using the existing metadata. To preserve the historical corpus, run the script only in a separate working copy.

#### 4.1. Rerunning a specific generation

If a technical failure occurs during data collection, such as a missing response or communication error, a specific generation can be rerun.

For example, to repeat generation C5:

    node coleta-codex.mjs C5

Reruns must be performed exclusively in cases of technical failure, rather than to replace unsatisfactory responses or correct issues identified in the generated code.

All such occurrences must be properly documented to preserve the transparency of the procedure.

### 5. Output files and records

The data collection results are stored in the [`coleta/`](coleta/) directory.

| File or directory | Description |
|---|---|
| `C#/C#.js` ([C1](coleta/C1/C1.js)) | Original JavaScript code extracted from the AI-generated response |
| `C#/resposta-final.md` ([C1](coleta/C1/resposta-final.md)) | Complete response produced by the AI tool |
| `C#/eventos.jsonl` ([C1](coleta/C1/eventos.jsonl)) | Complete event log of the generation session |
| `C#/prompt-enviado.txt` ([C1](coleta/C1/prompt-enviado.txt)) | Exact prompt submitted to the AI tool |
| `C#/metadados.json` ([C1](coleta/C1/metadados.json)) | Generation metadata and settings, including cryptographic hashes |
| [`manifesto.csv`](coleta/manifesto.csv) | Integrity manifest corresponding to Table 15 in Appendix B |
| _falhas/ | Records of attempts affected by technical failures that did not produce valid responses for collection |

The `#` symbol represents the numerical identifier of each code sample, ranging from 1 to 12.

Attempts stored in `_falhas/` are not part of the analyzed corpus and must be documented as technical occurrences.

#### 5.1. Code extraction

JavaScript files were extracted from the final responses solely by removing Markdown code fences, when present.

No modifications, corrections, optimizations, or reformulations were made to the original code.

If the script displays the message `EXTRAÇÃO MANUAL NECESSÁRIA` (MANUAL EXTRACTION REQUIRED), indicating a response containing more than one code block:

1. Preserve the complete response.
2. Document the occurrence.
3. Do not arbitrarily modify or combine the code blocks.
4. Define and document the extraction criteria before incorporating the code into the analysis.

### 6. Methodological protocol

As described in Section 3.3 of the thesis, code generation followed the protocol below:

- Use of the Codex CLI in non-interactive mode (`codex exec`).
- Use of the same model and reasoning effort throughout all generations.
- Independent generation sessions using the `--ephemeral` option.
- Use of a new and empty temporary directory for each generation.
- Execution outside Git repositories.
- Absence of AGENTS.md files and additional context files.
- Read-only sandbox configuration.
- No network access by the agent during generation.
- No package installation or file writing by the agent.
- No subsequent requests for correction, completion, or optimization.
- Complete preservation of the original responses.
- Recording of metadata and calculation of SHA-256 cryptographic hashes.

These conditions were adopted to reduce interference from external contexts and enable comparisons between responses generated from identical prompts.

### 7. File integrity verification

SHA-256 cryptographic hashes allow verification of the integrity of the original files and identification of potential modifications made after data collection.

To calculate the SHA-256 hash of a file using PowerShell on Windows:

    Get-FileHash ./coleta/C1/C1.js -Algorithm SHA256

On Linux systems:

    sha256sum ./coleta/C1/C1.js

On macOS systems:

    shasum -a 256 ./coleta/C1/C1.js

The resulting hash must be compared with the corresponding value recorded in the [`coleta/manifesto.csv`](coleta/manifesto.csv) file.

This procedure can be repeated for all 12 code samples in the corpus.

Seemingly minor modifications, such as changes to indentation, whitespace, character encoding, or line endings, may alter a file's cryptographic hash.

Matching hashes establish correspondence between the files and the values recorded in the manifest but do not establish functional correctness or code security.

### 8. Reproducibility and limitations

This kit enables examination, verification, and replication of the generation procedure employed in the research.

However, using identical prompts, models, and settings does not guarantee responses identical to the original ones, due to the variability of AI-generated responses and potential changes in tool and model availability.

The original corpus must be preserved as a documentary record of the conditions and results obtained during the data collection conducted on November 12, 2026.

The code samples were assessed exclusively through qualitative static inspection. They were not executed, experimentally validated, or deployed on physical devices, networks, or real services.

**The code samples provided are intended for academic research and do not constitute validated or production-ready solutions.**

### 9. Academic reference

GARRIDO, Filipe Lorençon. **Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação.** Undergraduate thesis in Control and Automation Engineering — Federal University of Technology – Paraná, Cornélio Procópio, Brazil, 2026.