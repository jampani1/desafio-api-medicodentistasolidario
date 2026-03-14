const express = require('express');
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const voluntarios = [];
let proximoId = 1;

function validarNome(nome) {
  if (!nome || typeof nome !== 'string') {
    return 'Nome e obrigatorio';
  }
  if (nome.trim().length < 3) {
    return 'Nome deve ter no minimo 3 caracteres';
  }
  return null;
}

function validarEmail(email) {
  if (!email || typeof email !== 'string') {
    return 'Email e obrigatorio';
  }
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    return 'Email deve ter formato valido (exemplo@dominio.com)';
  }
  return null;
}

function validarTelefone(telefone) {
  if (!telefone || typeof telefone !== 'string') {
    return 'Telefone e obrigatorio';
  }
  const apenasNumeros = telefone.replace(/\D/g, '');
  if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
    return 'Telefone deve ter 10 ou 11 numeros';
  }
  return null;
}

function validarMensagem(mensagem) {
  if (!mensagem) return null;
  if (typeof mensagem !== 'string') {
    return 'Mensagem deve ser texto';
  }
  if (mensagem.length > 500) {
    return 'Mensagem deve ter no maximo 500 caracteres';
  }
  return null;
}

function validarTipo(tipo) {
  const tiposValidos = ['medico', 'dentista'];
  if (!tipo || typeof tipo !== 'string') {
    return 'Tipo e obrigatorio (medico ou dentista)';
  }
  if (!tiposValidos.includes(tipo.toLowerCase())) {
    return 'Tipo deve ser "medico" ou "dentista"';
  }
  return null;
}

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Voluntarios - Medicos e Dentistas Solidarios',
    rotas: {
      listar: 'GET /api/voluntarios',
      cadastrar: 'POST /api/voluntarios'
    }
  });
});

app.get('/api/voluntarios', (req, res) => {
  res.status(200).json({
    sucesso: true,
    total: voluntarios.length,
    dados: voluntarios
  });
});

app.post('/api/voluntarios', (req, res) => {
  const { nome, email, telefone, mensagem, tipo } = req.body;

  const erros = [];
  const erroNome = validarNome(nome);
  const erroEmail = validarEmail(email);
  const erroTelefone = validarTelefone(telefone);
  const erroMensagem = validarMensagem(mensagem);
  const erroTipo = validarTipo(tipo);

  if (erroNome) erros.push(erroNome);
  if (erroEmail) erros.push(erroEmail);
  if (erroTelefone) erros.push(erroTelefone);
  if (erroMensagem) erros.push(erroMensagem);
  if (erroTipo) erros.push(erroTipo);

  if (erros.length > 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Dados invalidos',
      detalhes: erros
    });
  }

  const novoVoluntario = {
    id: proximoId++,
    nome: nome.trim(),
    email: email.toLowerCase().trim(),
    telefone: telefone.replace(/\D/g, ''),
    mensagem: mensagem ? mensagem.trim() : null,
    tipo: tipo.toLowerCase(),
    dataCadastro: new Date().toISOString()
  };

  voluntarios.push(novoVoluntario);

  res.status(201).json({
    sucesso: true,
    mensagem: 'Voluntario cadastrado com sucesso!',
    dados: novoVoluntario
  });
});

app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    erro: 'Rota nao encontrada'
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
