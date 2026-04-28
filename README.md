# LLM Summarizer API

Este projeto consiste numa solução Full-Stack para sumarização e tradução de textos. A arquitetura utiliza uma API Node.js para gestão de tarefas e persistência de dados, integrada a um microserviço Python que processa os textos através de modelos de linguagem (LLMs).

## Tecnologias e Decisões Técnicas

* **Node.js & TypeScript**: Utilizados para garantir a tipagem estrita na gestão das tarefas e na persistência em sistema de arquivos de texto .JSON.
* **Python & FastAPI**: Escolhidos pela alta performance e facilidade de integração com bibliotecas de Inteligência Artificial.
* **LangChain & Hugging Face**: Implementação de ChatPromptTemplate para separar instruções de sistema (System) e entrada de utilizador (Human), garantindo maior controle sobre o comportamento do modelo.
* **Arquitetura de Modelos**: O sistema foi configurado com suporte a modelos instrucionais (Instruct-tuned) e adaptado para lidar com respostas em formato de chat ou texto puro, garantindo robustez caso o provedor de inferência altere o formato de saída.

## Estrutura do Projeto

* **node-api/**: API principal responsável pelas rotas e armazenamento.
* **python-llm/**: Serviço de processamento de linguagem natural.
* **tasks.json**: Arquivo de persistência local para armazenamento das tarefas processadas.

## Configuração do Ambiente

### 1. Requisitos
* Node.js v18 ou superior.
* Python 3.10 ou superior.

### 2. Variáveis de Ambiente
Crie os arquivos .env conforme abaixo:

**node-api/.env**
PORT=3005

**python-llm/.env**
HF_TOKEN=seu_token_aqui

## Como Executar 
**Backend Python**

cd python-llm
pip install -r requirements.txt
python app/main.py

**Backend Node.js**

cd node-api
npm install
npm run dev

## Endpoints da API (Porta 3005) Método - Endpoint - Descrição

POST - /tasks - Cria um resumo traduzido. Requer text e lang (pt, en, es).

GET - /tasks - Retorna a lista completa de tarefas guardadas.

GET - /tasks/:id - Retorna os detalhes de uma tarefa específica por ID.

DELETE - /tasks/:id - Remove uma tarefa específica do banco de dados.

DELETE - /tasks - Remove todas as tarefas cadastradas (limpeza total).