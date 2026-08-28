const express = require('express');
const app = express();
const PORT = 3000;

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use((req, res, next) => {
  console.log(
    `[${new Date().toLocaleTimeString()}] Acesso à rota: ${req.method} ${
      req.url
    }`
  );
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use((req, res) => {
  res.status(404).send(`
    <h1>Erro 404 - A atacadista não está disponível</h1>
    <p>A rota <strong>${req.url}</strong> não existe neste servidor.</p>
    <a href="/">Voltar para a página Index</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Atacado em http://localhost:${PORT}`);
});
