require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'respostas.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'troque-esta-senha';

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function lerRespostas() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const respostas = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  let precisaSalvar = false;
  respostas.forEach(r => {
    if (!r.id) {
      r.id = crypto.randomUUID();
      precisaSalvar = true;
    }
  });
  if (precisaSalvar) salvarRespostas(respostas);
  return respostas;
}

function salvarRespostas(respostas) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(respostas, null, 2));
}

function lerConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    return { pergunta: 'Quer fumar um comigo hoje?', opcoes: ['Sim', 'Não'] };
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

function salvarConfig(config) {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

function autenticar(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="Admin"');
    return res.status(401).send('Autenticacao necessaria');
  }
  const [user, pass] = Buffer.from(auth.split(' ')[1], 'base64').toString().split(':');
  if (user === ADMIN_USER && pass === ADMIN_PASS) return next();
  res.set('WWW-Authenticate', 'Basic realm="Admin"');
  return res.status(401).send('Credenciais invalidas');
}

app.post('/api/responder', (req, res) => {
  const { nome, resposta, observacao } = req.body;
  const config = lerConfig();
  if (!nome || !nome.trim() || !config.opcoes.includes(resposta)) {
    return res.status(400).json({ erro: 'Dados invalidos' });
  }
  const respostas = lerRespostas();
  respostas.push({
    id: crypto.randomUUID(),
    nome: nome.trim(),
    resposta,
    observacao: typeof observacao === 'string' ? observacao.trim().slice(0, 1000) : '',
    data: new Date().toISOString()
  });
  salvarRespostas(respostas);
  res.json({ ok: true });
});

app.get('/api/respostas', autenticar, (req, res) => {
  res.json(lerRespostas());
});

app.delete('/api/respostas/:id', autenticar, (req, res) => {
  const respostas = lerRespostas();
  const restantes = respostas.filter(r => r.id !== req.params.id);
  if (restantes.length === respostas.length) {
    return res.status(404).json({ erro: 'Resposta nao encontrada' });
  }
  salvarRespostas(restantes);
  res.json({ ok: true });
});

app.get('/api/config', (req, res) => {
  res.json(lerConfig());
});

app.post('/api/config', autenticar, (req, res) => {
  const { pergunta, opcoes } = req.body;
  const opcoesLimpas = Array.isArray(opcoes)
    ? opcoes.map(o => String(o).trim()).filter(o => o.length > 0)
    : [];
  if (!pergunta || !pergunta.trim() || opcoesLimpas.length < 2) {
    return res.status(400).json({ erro: 'Informe a pergunta e pelo menos 2 opcoes' });
  }
  salvarConfig({ pergunta: pergunta.trim(), opcoes: opcoesLimpas });
  res.json({ ok: true });
});

app.get('/admin', autenticar, (req, res) => {
  res.sendFile(path.join(__dirname, 'private', 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
