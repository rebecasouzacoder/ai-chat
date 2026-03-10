# 🤖 Minha IA Chat

Aplicação de chat com **IA em streaming**, construída com **React no frontend** e **Node.js no backend**.
O projeto permite enviar mensagens para uma IA e receber respostas **em tempo real**, simulando a experiência de chats modernos como ChatGPT.

Além disso, o histórico de conversas é **persistido no navegador**, permitindo que as mensagens continuem disponíveis mesmo após recarregar a página ou reiniciar o servidor.

---

# 📸 Interface

O projeto possui:

* Layout estilo **chat moderno**
* Tema **dark (preto azulado)**
* Respostas da IA **em streaming**
* Histórico de mensagens salvo no navegador
* Sidebar preparada para histórico de conversas

---

# 🚀 Tecnologias utilizadas

### Frontend

* React
* TypeScript
* Fetch API (Streaming)
* LocalStorage

### Backend

* Node.js
* Express
* Streaming de resposta da IA

---

# 📂 Estrutura do projeto

```
project
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   └── ChatPage.tsx
│   │   └── App.tsx
│   │
│   └── package.json
│
└── backend
    ├── server.js
    └── package.json
```

---

# ⚙️ Instalação

Clone o projeto:

```
git clone https://github.com/seu-usuario/minha-ia-chat
```

Entre na pasta do projeto:

```
cd minha-ia-chat
```

---

# ▶️ Rodando o Backend

Entre na pasta do backend:

```
cd backend
```

Instale as dependências:

```
npm install
```

Inicie o servidor:

```
node server.js
```

O backend ficará disponível em:

```
http://localhost:3001
```

---

# ▶️ Rodando o Frontend

Abra outra aba do terminal.

Entre na pasta do frontend:

```
cd frontend
```

Instale as dependências:

```
npm install
```

Execute o projeto:

```
npm run dev
```

O frontend ficará disponível em:

```
http://localhost:5173
```

🧠 Configurando a IA Local (Ollama)

Este projeto utiliza o Ollama para executar modelos de linguagem localmente na máquina.

Isso permite que a IA funcione sem depender de APIs pagas, utilizando modelos open-source.

📥 Instalando o Ollama

Acesse o site oficial:

👉 https://ollama.com

Baixe e instale o Ollama para seu sistema operacional.

Após instalar, confirme que ele está funcionando executando no terminal:

ollama --version
📦 Baixando o modelo de IA

Este projeto utiliza o modelo:

llama3

Para baixar o modelo execute:

ollama pull llama3

O download pode levar alguns minutos dependendo da velocidade da internet.

▶️ Iniciando o modelo

Depois de baixar o modelo, execute:

ollama run llama3

Isso iniciará o modelo de IA local.

Você verá algo parecido com:

>>> Send a message (/? for help)

Pressione:

CTRL + C

para sair do modo interativo.

O modelo permanecerá disponível para a API utilizar.
---

# 💬 Como usar

1. Digite uma mensagem no campo de entrada
2. Clique em **Enviar** ou pressione **Enter**
3. A mensagem será enviada para a API
4. A resposta da IA será exibida **em streaming**

---

# 💾 Persistência de mensagens

O histórico de mensagens é salvo automaticamente utilizando **LocalStorage**.

Isso significa que:

* O chat permanece salvo mesmo após atualizar a página
* O histórico continua disponível mesmo se a API for desligada
* As mensagens são carregadas automaticamente ao abrir o aplicativo

---

# 🔄 Fluxo da aplicação

```
Usuário digita mensagem
        ↓
Frontend envia POST /chat
        ↓
Backend processa mensagem
        ↓
Resposta da IA enviada em streaming
        ↓
Frontend renderiza a resposta em tempo real
```

---

# 🧠 Próximas melhorias

Algumas evoluções possíveis para o projeto:

* Histórico de **múltiplas conversas**
* Renderização **Markdown**
* Suporte a **código com syntax highlight**
* **Scroll automático** nas respostas
* Persistência em **banco de dados**
* Upload de **PDFs para consulta pela IA**
* Autenticação de usuário

---

# 📜 Licença

Este projeto é livre para uso educacional e experimentação.
