# Llama Chatbot

A simple AI-powered chatbot using Llama model via Together AI's API.

## Setup

1. Clone the repository
2. Install dependencies:
   
   npm install
   
3. Create a .env file in the project root with your Together AI API key:
   
   TOGETHER_API_KEY=your_api_key_here
   PORT=3000
   
   Get your API key by signing up at [Together AI](https://www.together.ai/)

4. Start the server:
   
   npm start
   

5. Open your browser and navigate to http://localhost:3000

## Features

- Simple chat interface
- Powered by Llama model via Together AI
- Conversation history for context-aware responses
- Mobile-responsive design

## Notes

- Together AI offers some free credits for new users
- To minimize costs, the app uses a smaller Llama model and implements rate limiting
- You can adjust model parameters in the server.js file

## License

MIT