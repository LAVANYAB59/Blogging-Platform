
const express = require('express');
const router = express.Router();
const read = require('../data/blogs');
const Blog = require('../models/blog');

router.get('/', (req, res) => {
  res.json(read);
});

module.exports = router;
