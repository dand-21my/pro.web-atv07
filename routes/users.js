const express = require('express');
const router = express.Router();

router.get('/signin', (req, res) => {
  res.send('<h1>atacado /users/signin</h1>');
});

router.get('/signup', (req, res) => {
  res.send('<h1>atacado /users/signup</h1>');
});

router.get('/', (req, res) => {
  res.redirect('/users/signup');
});

router.get('/:userid', (req, res) => {
  const { userid } = req.params;
  res.send(`<h1>Bem-vindo(a), usuário ${userid}!</h1>`);
});

module.exports = router;
