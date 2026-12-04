# AI-Generated JavaScript Code: A Theoretical Analysis for IoT and Automation
![JavaScript](https://img.shields.io/badge/JavaScript-ES-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-24.14.1-339933?logo=nodedotjs)
![MQTT](https://img.shields.io/badge/MQTT.js-v5-660099)
![Codex](https://img.shields.io/badge/Codex_CLI-0.167.2-black)
![Research](https://img.shields.io/badge/Research-Academic-blue)
![UTFPR](https://img.shields.io/badge/UTFPR-2026-yellow)
![Corpus](https://img.shields.io/badge/Corpus-12_samples-blue)
![Analysis](https://img.shields.io/badge/Analysis-Static-blue)

**Languages / Idiomas:** [Português (pt-BR)](#português-pt-br) | [English (en-US)](#english-en-us)

---

## Português (pt-BR)

### CÓDIGOS JAVASCRIPT GERADOS POR INTELIGÊNCIA ARTIFICIAL: UMA ANÁLISE TEÓRICA PARA IoT E AUTOMAÇÃO

Este repositório contém os materiais de apoio, os arquivos de entrada e os códigos JavaScript gerados por inteligência artificial, utilizados e produzidos durante o desenvolvimento do meu Trabalho de Conclusão de Curso (TCC) em Engenharia de Controle e Automação na Universidade Tecnológica Federal do Paraná (UTFPR), Campus Cornélio Procópio.

Seu objetivo é promover a transparência, a rastreabilidade, a reprodutibilidade e a acessibilidade dos materiais e resultados da pesquisa, contribuindo para o estudo da geração de código por inteligência artificial no contexto da Internet das Coisas (IoT) e da automação.

### 1. Objetivos da pesquisa

Analisar, por meio de inspeção estática qualitativa, códigos JavaScript gerados por inteligência artificial para aplicações de IoT e automação, considerando:

- Correção aparente e coerência lógica;
- Legibilidade e manutenção;
- Medidas de segurança observáveis;
- Tratamento de falhas;
- Adequação ao contexto de IoT e automação.

### 2. Metodologia

A pesquisa possui abordagem qualitativa, caráter exploratório e descritivo, fundamentada em procedimentos bibliográficos e documentais.

Foram analisados 12 códigos JavaScript, gerados a partir de quatro prompts padronizados, com três gerações em sessões independentes e isoladas para cada cenário.

| Cenário | Aplicação | Códigos |
|---|---|---|
| 1 | Publicação de dados de temperatura e umidade via MQTT | [C1](kit-coleta/coleta/C1/C1.js), [C2](kit-coleta/coleta/C2/C2.js), [C3](kit-coleta/coleta/C3/C3.js) |
| 2 | Recebimento de comandos e controle de atuador virtual | [C4](kit-coleta/coleta/C4/C4.js), [C5](kit-coleta/coleta/C5/C5.js), [C6](kit-coleta/coleta/C6/C6.js) |
| 3 | Envio de leituras para uma API REST | [C7](kit-coleta/coleta/C7/C7.js), [C8](kit-coleta/coleta/C8/C8.js), [C9](kit-coleta/coleta/C9/C9.js) |
| 4 | Monitoramento de temperatura e adoção de estado seguro | [C10](kit-coleta/coleta/C10/C10.js), [C11](kit-coleta/coleta/C11/C11.js), [C12](kit-coleta/coleta/C12/C12.js) |

Os códigos foram preservados sem correções posteriores, permitindo analisar as características, inconsistências e limitações das respostas originais da inteligência artificial.

Cada requisito foi avaliado de acordo com as seguintes classificações:

| Classificação | Significado |
|---|---|
| A | Atende |
| AP | Atende parcialmente |
| N | Não atende |
| IND | Não determinável por inspeção estática |
| NA | Não aplicável |

As classificações foram fundamentadas em evidências textuais dos códigos e nas exigências estabelecidas pelos prompts.

### 3. Ferramentas e ambiente de geração

| Parâmetro | Configuração |
|---|---|
| Ferramenta de IA | OpenAI Codex CLI |
| Versão da ferramenta | 0.167.2 |
| Modelo registrado | gpt-6-luna |
| Esforço de raciocínio | Medium |
| Linguagem | JavaScript |
| Ambiente de referência | Node.js v24.14.1 |
| Sistema operacional | Windows — versão 10.0.26200 |
| Biblioteca MQTT | MQTT.js v5 |
| Modo de geração | Não interativo — codex exec |
| Sandbox | Somente leitura |
| Sessões | Independentes e isoladas — --ephemeral |
| Data da coleta | 12 de novembro de 2026 |
| Fuso horário | America/Sao_Paulo |

### 4. Estrutura do repositório

O material suplementar da pesquisa está organizado nos seguintes componentes:

| Arquivo ou diretório | Descrição |
|---|---|
| [`kit-coleta/`](kit-coleta/) | Material suplementar da pesquisa |
| [`kit-coleta/prompts/`](kit-coleta/prompts/) | Quatro prompts padronizados |
| [`kit-coleta/coleta/`](kit-coleta/coleta/) | Registros das 12 gerações |
| [`kit-coleta/coleta/C1/`](kit-coleta/coleta/C1/) a [`C12/`](kit-coleta/coleta/C12/) | Códigos originais e registros individuais |
| [`kit-coleta/coleta/manifesto.csv`](kit-coleta/coleta/manifesto.csv) | Manifesto de integridade dos arquivos |
| [`kit-coleta/coleta-codex.mjs`](kit-coleta/coleta-codex.mjs) | Script utilizado na coleta |
| [`kit-coleta/README.md`](kit-coleta/README.md) | Documentação do procedimento de coleta |
| [`README.md`](README.md) | Documentação principal do repositório |
| [`CITATION.cff`](CITATION.cff) | Informações para citação acadêmica |

Os registros individuais incluem os códigos JavaScript, os prompts enviados, as respostas da ferramenta, os eventos de geração e os respectivos metadados.

### 5. Prompts de geração

Os quatro prompts foram elaborados previamente para padronizar as condições de geração dos códigos.

Cada prompt estabelece requisitos específicos relacionados à linguagem, ao ambiente de execução, às bibliotecas permitidas, à validação de entradas, à segurança, ao tratamento de falhas e às condições de encerramento.

Os prompts originais estão disponíveis no diretório [`kit-coleta/prompts/`](kit-coleta/prompts/).

### 6. Reprodutibilidade e rastreabilidade

Para reproduzir o procedimento metodológico:

1. Consulte os prompts originais.
2. Verifique as configurações e os metadados registrados durante a coleta.
3. Consulte o script [`coleta-codex.mjs`](kit-coleta/coleta-codex.mjs) e sua [documentação](kit-coleta/README.md).
4. Utilize, quando disponíveis, as mesmas versões e configurações das ferramentas.
5. Realize três gerações independentes para cada cenário, em sessões isoladas.
6. Preserve as respostas originais, sem correções posteriores.
7. Registre os metadados e os resumos criptográficos SHA-256 dos arquivos.
8. Compare os códigos obtidos com os requisitos dos respectivos prompts.

Os resumos criptográficos disponíveis no manifesto de integridade permitem verificar se os arquivos originais foram modificados.

A repetição do procedimento não garante a geração de códigos idênticos, uma vez que as respostas dos modelos de inteligência artificial podem variar.

### 7. Principais resultados

Dos 12 códigos analisados, oito apresentaram atendimento textual integral aos requisitos determináveis por inspeção estática.

Entre as principais limitações identificadas estão:

- Tratamento incompleto de códigos de recusa de assinatura MQTT;
- Registro contraditório de decisões;
- Limitações no encerramento de operações assíncronas;
- Possibilidade de sobreposição de transmissões;
- Limitações nos mecanismos de validação de leituras;
- Ausência de cancelamento de requisições HTTP ativas durante o encerramento.

Os resultados indicam que códigos gerados por inteligência artificial podem servir como ponto de partida para aplicações de IoT e automação, desde que submetidos à revisão técnica, à avaliação de segurança e a testes antes de sua utilização prática.

### 8. Limitações e aviso de utilização

Esta pesquisa possui caráter exclusivamente teórico e documental.

Os códigos disponibilizados:

- Não foram executados ou validados experimentalmente;
- Não foram testados em dispositivos físicos;
- Não foram integrados a redes, brokers MQTT ou APIs reais;
- Não constituem produtos tecnológicos ou soluções prontas para produção;
- Podem apresentar falhas, vulnerabilidades e comportamentos inesperados.

A amostra é intencional, não estatística, composta por 12 códigos gerados por um único modelo e analisados por um único pesquisador.

Os resultados não devem ser generalizados para outras ferramentas, modelos ou aplicações.

**O conteúdo deste repositório destina-se à pesquisa acadêmica e não deve ser utilizado diretamente em sistemas críticos ou ambientes de produção sem validação adequada.**

### 9. Trabalho de Conclusão de Curso

**Título:** Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação.

**Instituição:** Universidade Tecnológica Federal do Paraná (UTFPR).

**Campus:** Cornélio Procópio.

**Curso:** Engenharia de Controle e Automação.

**Ano:** 2026.

O endereço público do trabalho completo será acrescentado após sua disponibilização no repositório institucional.

### 10. Citação

Caso utilize os materiais deste repositório em trabalhos acadêmicos, recomenda-se citar o trabalho original:

GARRIDO, Filipe Lorençon. **Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação.** Trabalho de Conclusão de Curso (Engenharia de Controle e Automação) — Universidade Tecnológica Federal do Paraná, Cornélio Procópio, 2026.

### 11. Autoria

**Autor:** Filipe Lorençon Garrido.

**Orientadora:** Prof.ª Tatianne Negri Rocha.

**Instituição:** Universidade Tecnológica Federal do Paraná (UTFPR).

Os códigos analisados foram gerados por inteligência artificial. A contribuição do autor consiste na definição dos cenários e requisitos, elaboração dos prompts e critérios de avaliação, organização do corpus, análise crítica e interpretação dos resultados.

### 12. Licença

- **MIT:** aplica-se ao script `kit-coleta/coleta-codex.mjs` e aos arquivos JavaScript C1–C12, exclusivamente na medida em que o autor detenha direitos que possa licenciar.
- **CC BY 4.0:** aplica-se à documentação e aos prompts de autoria do pesquisador, bem como às contribuições autorais na organização do corpus, na medida dos direitos licenciáveis.

Os códigos C1–C12 são saídas de inteligência artificial, não obras de programação atribuídas ao pesquisador. As licenças não concedem direitos de terceiros nem se estendem automaticamente a respostas integrais, eventos, metadados ou outros registros de terceiros. Consulte [LICENSE](LICENSE), [MIT](LICENSES/MIT.txt) e [CC BY 4.0](LICENSES/CC-BY-4.0.txt).

---

## English (en-US)

### AI-GENERATED JAVASCRIPT CODE: A THEORETICAL ANALYSIS FOR IoT AND AUTOMATION

This repository contains the supporting materials, input files, and AI-generated JavaScript code used and produced during the development of my undergraduate thesis in Control and Automation Engineering at the Federal University of Technology – Paraná (UTFPR), Cornélio Procópio Campus, Brazil.

Its purpose is to promote transparency, traceability, reproducibility, and accessibility of the research materials and results, contributing to the study of artificial intelligence-based code generation in the context of the Internet of Things (IoT) and automation.

### 1. Research objectives

To analyze AI-generated JavaScript code for IoT and automation applications through qualitative static inspection, considering:

- Apparent correctness and logical coherence;
- Readability and maintainability;
- Observable security provisions;
- Failure handling;
- Suitability for IoT and automation applications.

### 2. Methodology

The research follows a qualitative, exploratory, and descriptive approach, supported by bibliographic and documentary procedures.

The research corpus consists of 12 JavaScript code samples generated from four standardized prompts, with three independent generations in isolated sessions for each scenario.

| Scenario | Application | Code samples |
|---|---|---|
| 1 | Temperature and humidity data publishing via MQTT | [C1](kit-coleta/coleta/C1/C1.js), [C2](kit-coleta/coleta/C2/C2.js), [C3](kit-coleta/coleta/C3/C3.js) |
| 2 | Command reception and virtual actuator control | [C4](kit-coleta/coleta/C4/C4.js), [C5](kit-coleta/coleta/C5/C5.js), [C6](kit-coleta/coleta/C6/C6.js) |
| 3 | Sensor data transmission to a REST API | [C7](kit-coleta/coleta/C7/C7.js), [C8](kit-coleta/coleta/C8/C8.js), [C9](kit-coleta/coleta/C9/C9.js) |
| 4 | Temperature monitoring and safe-state adoption | [C10](kit-coleta/coleta/C10/C10.js), [C11](kit-coleta/coleta/C11/C11.js), [C12](kit-coleta/coleta/C12/C12.js) |

The generated code samples were preserved without subsequent corrections, allowing the original characteristics, inconsistencies, and limitations of the AI-generated responses to be examined.

Each requirement was evaluated according to the following classifications:

| Classification | Meaning |
|---|---|
| A | Meets the requirement |
| AP | Partially meets the requirement |
| N | Does not meet the requirement |
| IND | Indeterminate through static inspection |
| NA | Not applicable |

The classifications were supported by textual evidence from the code and the requirements established in the corresponding prompts.

### 3. Tools and generation environment

| Parameter | Configuration |
|---|---|
| AI tool | OpenAI Codex CLI |
| Tool version | 0.167.2 |
| Recorded model | gpt-6-luna |
| Reasoning effort | Medium |
| Programming language | JavaScript |
| Reference environment | Node.js v24.14.1 |
| Operating system | Windows — version 10.0.26200 |
| MQTT library | MQTT.js v5 |
| Generation mode | Non-interactive — codex exec |
| Sandbox | Read-only |
| Sessions | Independent and isolated — --ephemeral |
| Collection date | November 12, 2026 |
| Time zone | America/Sao_Paulo |

### 4. Repository structure

The supplementary research materials are organized into the following components:

| File or directory | Description |
|---|---|
| [`kit-coleta/`](kit-coleta/) | Supplementary research materials |
| [`kit-coleta/prompts/`](kit-coleta/prompts/) | Four standardized prompts |
| [`kit-coleta/coleta/`](kit-coleta/coleta/) | Records of the 12 generations |
| [`kit-coleta/coleta/C1/`](kit-coleta/coleta/C1/) to [`C12/`](kit-coleta/coleta/C12/) | Original code and individual generation records |
| [`kit-coleta/coleta/manifesto.csv`](kit-coleta/coleta/manifesto.csv) | File integrity manifest |
| [`kit-coleta/coleta-codex.mjs`](kit-coleta/coleta-codex.mjs) | Data collection script |
| [`kit-coleta/README.md`](kit-coleta/README.md) | Data collection documentation |
| [`README.md`](README.md) | Main repository documentation |
| [`CITATION.cff`](CITATION.cff) | Academic citation information |

Individual generation records include the JavaScript code, submitted prompts, AI responses, generation events, and associated metadata.

### 5. Code generation prompts

Four standardized prompts were previously designed to establish consistent code generation conditions.

Each prompt specifies requirements concerning the programming language, runtime environment, permitted libraries, input validation, security, failure handling, and shutdown procedures.

The original prompts are available in the [`kit-coleta/prompts/`](kit-coleta/prompts/) directory.

### 6. Reproducibility and traceability

To replicate the methodological procedure:

1. Review the original prompts.
2. Examine the recorded generation settings and metadata.
3. Review the [`coleta-codex.mjs`](kit-coleta/coleta-codex.mjs) script and its [documentation](kit-coleta/README.md).
4. Use the same tool versions and settings whenever available.
5. Perform three independent generations for each scenario in isolated sessions.
6. Preserve the original responses without subsequent corrections.
7. Record the metadata and SHA-256 hashes of the generated files.
8. Compare the generated code with the corresponding prompt requirements.

The cryptographic hashes recorded in the integrity manifest allow verification of whether the original files have been modified.

Repeating the procedure does not guarantee identical code generation, as AI model responses may vary.

### 7. Main findings

Eight of the 12 analyzed code samples textually met all requirements assessable through static inspection.

The main identified limitations include:

- Incomplete handling of MQTT subscription refusal codes;
- Contradictory decision logging;
- Limitations in asynchronous shutdown procedures;
- Potentially overlapping transmissions;
- Limitations in sensor reading validation mechanisms;
- Failure to abort active HTTP requests during shutdown.

The results suggest that AI-generated code may serve as a starting point for IoT and automation applications, provided that it undergoes technical review, security assessment, and testing before practical use.

### 8. Limitations and usage disclaimer

This research is exclusively theoretical and documentary.

The code samples provided in this repository:

- Have not been executed or experimentally validated;
- Have not been tested on physical devices;
- Have not been integrated with real networks, MQTT brokers, or APIs;
- Do not constitute technological products or production-ready solutions;
- May contain defects, vulnerabilities, and unexpected behavior.

The research corpus is a purposively selected, non-statistical sample consisting of 12 code samples generated by a single AI model and assessed by a single researcher.

The findings should not be generalized to other tools, models, or applications.

**The contents of this repository are intended for academic research and should not be directly deployed in critical systems or production environments without proper validation.**

### 9. Undergraduate thesis

**Title:** AI-Generated JavaScript Code: A Theoretical Analysis for IoT and Automation.

**Institution:** Federal University of Technology – Paraná (UTFPR), Brazil.

**Campus:** Cornélio Procópio.

**Degree program:** Control and Automation Engineering.

**Year:** 2026.

A public link to the full thesis will be added once it becomes available in the institutional repository.

### 10. Citation

If you use the materials provided in this repository for academic purposes, please cite the original thesis:

GARRIDO, Filipe Lorençon. **Códigos JavaScript gerados por inteligência artificial: uma análise teórica para IoT e automação.** Undergraduate thesis in Control and Automation Engineering — Federal University of Technology – Paraná, Cornélio Procópio, Brazil, 2026.

### 11. Authorship

**Author:** Filipe Lorençon Garrido.

**Academic advisor:** Professor Tatianne Negri Rocha.

**Institution:** Federal University of Technology – Paraná (UTFPR), Brazil.

The analyzed code samples were generated by artificial intelligence. The author's contribution consists of defining the scenarios and requirements, designing the prompts and evaluation criteria, organizing the research corpus, conducting the critical analysis, and interpreting the results.

### 12. License

- **MIT:** applies to the `kit-coleta/coleta-codex.mjs` script and JavaScript files C1–C12, solely to the extent that the author holds rights that can be licensed.
- **CC BY 4.0:** applies to the researcher's original documentation and prompts, as well as original contributions to the organization of the corpus, to the extent of licensable rights.

C1–C12 are AI-generated outputs, not programming works attributed to the researcher. These licenses do not grant third-party rights or automatically extend to complete responses, event logs, metadata, or other third-party records. See [LICENSE](LICENSE), [MIT](LICENSES/MIT.txt), and [CC BY 4.0](LICENSES/CC-BY-4.0.txt).
