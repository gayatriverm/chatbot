document.addEventListener('DOMContentLoaded', () => {
  const chatMessages = document.getElementById('chat-messages');
  const userInput = document.getElementById('user-input');
  const sendButton = document.getElementById('send-button');
  
  // Store chat history for context
  const chatHistory = [
    { role: 'assistant', content: 'Hello! I\'m your AI assistant powered by Llama. How can I help you today?' }
  ];

  // Auto-resize input
  userInput.addEventListener('input', () => {
    userInput.style.height = 'auto';
    userInput.style.height = (userInput.scrollHeight) + 'px';
  });

  // Send message on Enter (but allow Shift+Enter for new lines)
  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  sendButton.addEventListener('click', sendMessage);

  function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message to UI
    addMessageToUI('user', message);
    
    // Add to history
    chatHistory.push({ role: 'user', content: message });
    
    // Clear input
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Add loading indicator
    const loadingMessage = addMessageToUI('bot', 'Thinking', true);
    
    // Call API
    fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        chatHistory: chatHistory.slice(0, -1), // Send previous history (excluding the just-sent message)
      }),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('API request failed');
      }
      return response.json();
    })
    .then(data => {
      // Remove loading message
      loadingMessage.remove();
      
      // Add bot response
      addMessageToUI('bot', data.response);
      
      // Add to history
      chatHistory.push({ role: 'assistant', content: data.response });
      
      // Scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;
    })
    .catch(error => {
      console.error('Error:', error);
      loadingMessage.remove();
      addMessageToUI('bot', 'Sorry, I encountered an error. Please try again later.');
    });
  }

  function addMessageToUI(role, content, isLoading = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', role);
    
    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');
    if (isLoading) messageContent.classList.add('loading');
    
    messageContent.textContent = content;
    messageDiv.appendChild(messageContent);
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return messageDiv;
  }
});