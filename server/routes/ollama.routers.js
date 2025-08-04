// Example: routes/ollama.js
const express = require("express");
const router = express.Router();
const axios = require("axios");

const {
  ollamaResponse
} = require("../controllers/ollama.controllers.js");

router.route("/talk").post(ollamaResponse);

module.exports = router;
