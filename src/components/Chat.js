import React, { useState, useRef, useEffect } from 'react';
import './Chat.css';
import Message from './Message';

// Parse EigenAI response format to extract content and reasoning
const parseEigenAIResponse = (rawContent) => {
  const endTagIndex = rawContent.indexOf('<|end|>');
  
  if (endTagIndex === -1) {
    // No end tag found, return the content as-is
    return {
      content: rawContent,
      reasoning: null
    };
  }
  
  // Extract content after <|end|> tag
  const content = rawContent.substring(endTagIndex + 7).trim();
  
  // Extract reasoning from the analysis channel
  const channelMatch = rawContent.match(/<\|channel\|>analysis<\|message\|>(.*?)<\|end\|>/s);
  const reasoning = channelMatch ? channelMatch[1].trim() : null;
  
  return {
    content: content || 'No response received',
    reasoning: reasoning
  };
};

const Chat = ({ apiKey, maxTokens, onApiKeyRequired }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;

    // Check if API key is available
    if (!apiKey) {
      onApiKeyRequired();
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3002/api/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          apiKey: apiKey,
          model: 'gpt-oss-120b-f16',
          max_tokens: maxTokens,
          seed: 42,
          messages: [
            {
              role: 'user',
              content: inputValue.trim()
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      // Parse the response to extract content and reasoning
      const rawContent = data.choices?.[0]?.message?.content || 'No response received';
      const { content, reasoning } = parseEigenAIResponse(rawContent);
      
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: content,
        reasoning: reasoning,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error calling API:', error);
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `Error: ${error.message}`,
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="welcome-message">
            <h2>Welcome to deTERMinal</h2>
            <p>Start a conversation with EigenAI by typing a message below.</p>
            <p>Make sure to set your API Key in the top menu first.</p>
            <p>Hover over the 🧠 icon next to EigenAI responses to see the reasoning.</p>
            <p>EigenAI responses support **markdown** formatting including *italics*, `code`, and more!</p>
          </div>
        )}
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="loading-message">
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form className="input-form" onSubmit={handleSubmit}>
        <div className="input-container">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
            className="message-input"
            rows="1"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="send-button"
            disabled={!inputValue.trim() || isLoading}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
