const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('<h1>BEM-VINDO! AO DANDEIRES ATACADISTA!</h1>');
});

router.get('/about', (req, res) => {
  res.send('<h1>atacado /about</h1>');
});

router.post('/data', (req, res) => {
  res.send('<h1>atacado /data (Requisição POST recebida)</h1>');
});

module.exports = router;
