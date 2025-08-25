<div align="center">
  <img src="https://images.crunchbase.com/image/upload/c_pad,h_256,w_256,f_auto,q_auto:eco,dpr_1/r0rx7o4jm6jy2uvzt7xk" alt="Banner da DIO" title="Banner da DIO" width="200">
</div>

<div align="center">

![Static Badge](https://img.shields.io/badge/JavaScript-yellow?style=flat&logo=javascript&logoColor=%23ffffff&labelColor=%23222222&color=%23F7DF1E) ![Static Badge](https://img.shields.io/badge/Node.js-green?style=flat&logo=node.js&logoColor=%23ffffff&labelColor=%23222222&color=%23339933) ![Static Badge](https://img.shields.io/badge/Inquirer-blue?style=flat&logo=javascript&logoColor=%23ffffff&labelColor=%23222222&color=%230077B5) ![Static Badge](https://img.shields.io/badge/Chalk-orange?style=flat&logo=javascript&logoColor=%23ffffff&labelColor=%23222222&color=%23FF9800)

</div>

# 🔑 Gerador de Qr Code & Senhas

> Este projeto foi desenvolvido para criar um gerador de QR Codes e senhas. Ademais, o projeto foi feito para ser entregue na plataforma **[DIO](https://web.dio.me/track/96301410-2dd7-4bb7-b992-85cb0bf5f1a2)**.

---

## ⚒️ Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Inquirer](https://www.npmjs.com/package/inquirer) — para interações no terminal
- [Chalk](https://www.npmjs.com/package/chalk) — para estilizar mensagens no console
- [QR Code Terminal](https://www.npmjs.com/package/qrcode-terminal) - para gerar o QR Code

---

## 📌 Funcionalidades

✅ Cria QR codes, com duas possibilidades de tamanho
✅ Cria senhas aleatórias predefinidas pelo usuário em um `.env`

---

## ▶️ Como Executar

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/VitorGabrielLisboa/node.js-fundamentals-desafio-03.git
   cd node.js-fundamentals-desafio-03
   ```
2. **Instale as dependências**:
   ```bash
   npm install
   ```
3. **Execute o projeto**:
   ```bash
   npm run start:dev
   ```

---

## Estrutura do projeto

```bash
📦 node.js-fundamentals-desafio-03
 ┣ 📁 src
 ┃ ┣ 📁 prompts
 ┃ ┃ ┗ 📜 prompts.js      # Prompts do Inquirer
 ┃ ┣ 📁 services
 ┃ ┃ ┣ 📁 password
 ┃ ┃ ┃ ┣ 📜 create.js     # Lógica que retorna a senha
 ┃ ┃ ┃ ┗ 📜 handle.js     # Lida com a criação da senha
 ┃ ┃ ┗ 📁 qr-code
 ┃ ┃ ┃ ┣ 📜 create.js     # Lógica que retorna o qr-code
 ┃ ┃ ┃ ┗ 📜 handle.js     # Lida com a criação e exibição do QR Code
 ┃ ┗ 📜 index.js          # Ponto de entrada principal da aplicação
 ┣ 📜 package.json
 ┣ 📜 .env                # Configurações Password
 ┗ 📜 README.md           # Documentação do projeto
```

---

<div align="center" style="font-size: 0.8em;">
  Não é perfeito, mas está close enough ✨
</div>
