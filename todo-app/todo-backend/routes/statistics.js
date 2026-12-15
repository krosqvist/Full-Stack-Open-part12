const express = require('express');
const redis = require('../redis');

const router = express.Router();

router.get('/', async (req, res) => {
  const count = Number(await redis.get('added_todos')) || 0;
  res.json({ added_todos: count });
});

module.exports = router;