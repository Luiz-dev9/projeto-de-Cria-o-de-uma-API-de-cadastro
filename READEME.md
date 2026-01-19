# 📦 API de Usuários — Node.js + Express + MongoDB

Este projeto é uma **API REST simples para cadastro e listagem de usuários**, desenvolvida com **Node.js**, **Express** e **MongoDB Atlas**, utilizando **Mongoose** como ODM.

O projeto tem como objetivo **aprender e praticar backend**, entendendo como funciona a comunicação entre servidor, rotas HTTP e banco de dados NoSQL.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JavaScript (ES Modules)

---

## 📂 Estrutura do Projeto

aula2/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── node_modules/user

### 📄 package.json

Arquivo de configuração do projeto.

Contém:
- Dependências da aplicação (express, mongoose)
- Scripts para rodar o servidor
- Configuração para uso de ES Modules (`"type": "module"`)


## 📦 Dependências

Para rodar o projeto, é necessário instalar as seguintes dependências:

- **express** → Framework web para criação da API
- **mongoose** → ODM para integração com o MongoDB

### Instalação das dependências

```bash
npm install express mongoose

###  Banco de Dados — MongoDB

Este projeto utiliza o **MongoDB** como banco de dados NoSQL, hospedado no **MongoDB Atlas**.

### Por que MongoDB?
- Estrutura flexível (documentos JSON)
- Fácil integração com Node.js
- Ideal para APIs REST e aplicações modernas
- Escalável e rápido para leitura e escrita

---

### 🔗 MongoDB Atlas

O MongoDB Atlas é um serviço em nuvem que permite:
- Criar clusters gratuitamente
- Gerenciar acessos e IPs
- Monitorar desempenho do banco

---

### ⚙️ Configuração da conexão

A conexão com o banco de dados é feita no arquivo `server.js` utilizando o **Mongoose**:

```js
mongoose.connect('SUA_STRING_DE_CONEXAO_DO_MONGODB_ATLAS')
