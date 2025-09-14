require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to handle chat requests
app.post('/api/chat', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;
    
    // Format conversation for the Llama model
    const formattedMessages = chatHistory.map(msg => 
      `${msg.role === 'user' ? 'Human' : 'Assistant'}: ${msg.content}`
    ).join('\n');
    
    const prompt = `${formattedMessages}${formattedMessages ? '\n' : ''}Human: ${message}\nAssistant:`;
    
    // Make a direct API call to Together AI
    const response = await axios.post(
      'https://api.together.xyz/v1/chat/completions',
      {
        model: "meta-llama/Llama-3.3-70B-Instruct-Turbo-Free",
        messages: [
          { role: "system", content: "You are a helpful, respectful and honest assistant." },
          ...chatHistory.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          { role: "user", content: message }
        ],
        temperature: 0.7,
        max_tokens: 1024
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.TOGETHER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    // Extract the assistant's response
    const aiResponse = response.data.choices[0].message.content;
    
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Error calling Together API:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'Failed to get response from AI',
      details: error.response?.data || error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});