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

## Como colocar no ar (Render, grátis)

O repositório já tem um `render.yaml` com tudo configurado. Passo a passo:

1. Crie uma conta gratuita em [render.com](https://render.com) (pode entrar com a conta do GitHub).
2. No painel do Render, clique em **New +** → **Blueprint**.
3. Conecte sua conta do GitHub e escolha este repositório (`site-meme`).
4. O Render vai ler o `render.yaml` e pedir os valores de `ADMIN_USER` e `ADMIN_PASS` — defina o usuário e a senha que você quer usar no painel admin.
5. Clique em **Apply**. Em alguns minutos o site estará no ar em um endereço tipo `https://site-meme.onrender.com`.

O admin fica em `https://seu-site.onrender.com/admin`.

### Avisos sobre o plano gratuito

- O site "dorme" depois de 15 minutos sem visitas; o primeiro acesso depois disso demora uns 30–60 segundos para acordar.
- **As respostas são salvas em arquivo no servidor e o plano gratuito não tem disco permanente**: a cada novo deploy (ou reinício do servidor) as respostas salvas são apagadas. Para uma enquete rápida isso costuma ser suficiente — é só anotar as respostas no admin de vez em quando. Se precisar guardar de forma permanente, é preciso um plano pago com disco ou trocar o armazenamento por um banco de dados.
