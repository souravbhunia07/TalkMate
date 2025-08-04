// Example: routes/ollama.js
const express = require("express");
const router = express.Router();
const axios = require("axios");

exports.ollamaResponse = async (req, res) => {
  const { message } = req.body;

  // Import ollama model and generate response
  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3.2:latest",
      prompt: `You are an experienced English teacher help improve my English and also do the follow up:\n\n${message}`,
      stream: false,
    });

    console.log(message);
    console.log(response.data.response);

    res.status(200).json({ response: response.data.response });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

