# 💳 Checkout com Pix - Fullstack

Aplicação fullstack de checkout com geração de pagamento via Pix, simulando um fluxo real de compra online.

O projeto integra frontend e backend para criar um ciclo completo: seleção de produtos → carrinho → preenchimento de dados → geração do pagamento → redirecionamento para o ticket Pix.

---

## 🚀 Tecnologias utilizadas

### 🔧 Backend
- Node.js
- Express
- CORS
- API Mercado Pago

### 🎨 Frontend
- React
- Material UI
- Material Icons

---

## 🛒 Funcionalidades

- 📦 Listagem de produtos
- 🛍️ Carrinho de compras funcional
- ➕ Controle de quantidade de itens
- 🧾 Resumo do pedido (subtotal, entrega, total)
- 🧑 Formulário de dados do cliente
- ✅ Validação de campos (nome, email, CPF)
- 💳 Geração de pagamento via Pix
- 🔗 Redirecionamento para página de pagamento (ticket_url)
- ⏳ Loading durante processamento do pagamento

---

## 🔄 Fluxo da aplicação

1. Usuário seleciona produtos
2. Adiciona ao carrinho
3. Acessa checkout
4. Preenche dados pessoais
5. Backend valida e calcula o total
6. API do Mercado Pago gera o Pix
7. Usuário é redirecionado para o pagamento

---

## 🧠 Conceitos aplicados

- Separação de responsabilidades (routes, controllers, services)
- Validação de dados no backend (segurança)
- Integração com API externa
- Gerenciamento de estado no frontend
- Controle de loading e feedback visual
- Arquitetura cliente-servidor

---

## 📸 Screenshots


### 🏠 Página de produtos
![Produtos](./screenshots/home.png)

### 🛒 Carrinho de compras (Vazio)
![Carrinho](./screenshots/carrinho-vazio.png)

### 🛒 Carrinho de compras (com items)
![Carrinho](./screenshots/carrinho-cheio.png)

### 🧾 Checkout
![Checkout](./screenshots/checkout.png)

### ⏳ Loading ao gerar Pix
![Loading](./screenshots/loading.png)

### 💳 Página de pagamento Pix
![Pix](./screenshots/pagamento.png)

---

## ▶️ Como rodar o projeto

### 🔧 Backend

```bash
cd backend
npm install
npm start
```
### 🔧 Frontend
```bash
cd frontend
npm install
npm run dev
```

### 🔧 ariáveis de ambiente
- Crie um arquivo .env na pasta backend:
```bash
ACCESS_TOKEN=SEU_TOKEN_MERCADO_PAGO
```
### 🔧 Estrutura do projeto
- /frontend → aplicação React
- /backend → API Express + integração com Mercado Pago

### ⚠️ Observações
- Os valores dos produtos são validados no backend para evitar manipulação pelo cliente
- O pagamento é processado via ambiente de testes do Mercado Pago
- O projeto tem fins educacionais e de portfólio

### 📌 Melhorias futuras
- Implementar webhook para confirmação de pagamento
- Persistência de pedidos em banco de dados
- Autenticação de usuários
- Histórico de compras
