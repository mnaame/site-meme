# Site de enquete simples

Página com uma pergunta, opções de resposta configuráveis e campo de observação. Página de admin protegida por senha para ver e apagar respostas.

## Como rodar

```
npm install
```

Crie um arquivo `.env` na raiz (copie de `.env.example`) com o usuário e senha do admin:

```
ADMIN_USER=seu_usuario
ADMIN_PASS=sua_senha
```

Depois:

```
npm start
```

O site fica em `http://localhost:3000` e o admin em `http://localhost:3000/admin`.
