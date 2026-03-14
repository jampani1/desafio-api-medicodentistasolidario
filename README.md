# Médicos e Dentistas Solidários - API

Desafio Backend | Escola Vai na Web

## Stack

- Node.js
- Express
- Nodemon

## Como Executar

```bash
npm install
npm run dev
```

## Rotas da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /api/voluntarios | Lista todos os voluntários |
| POST | /api/voluntarios | Cadastra novo voluntário |

## Exemplo de Cadastro (POST)

```json
{
  "nome": "Dr. Carlos Silva",
  "email": "carlos@email.com",
  "telefone": "(11) 99999-8888",
  "mensagem": "Disponível aos sábados",
  "tipo": "medico"
}
```

## Validações

- Nome: mínimo 3 caracteres
- Email: formato válido
- Telefone: 10 ou 11 números
- Mensagem: máximo 500 caracteres
- Tipo: "medico" ou "dentista"
