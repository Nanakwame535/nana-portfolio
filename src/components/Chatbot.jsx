import React, { useState, useRef, useEffect } from 'react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Nana's AI assistant. Ask me about his skills, projects, or cybersecurity experience!", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate AI response (you'll replace this with actual API call)
    setTimeout(() => {
      const botResponse = generateResponse(input);
      const botMessage = { text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const generateResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('skill') || input.includes('what can you do') || input.includes('expertise')) {
      return "Nana specializes in Java, Python, and SQL for programming. In cybersecurity, he focuses on network security, threat analysis, and vulnerability assessment. He also has strong IT fundamentals in system administration and incident response.";
    }
    
    if (input.includes('project') || input.includes('work') || input.includes('build')) {
      return "Nana created a Fact Checking Website that verifies information using advanced algorithms. He's also worked on Security Assessment Tools for network vulnerability analysis. You can check out his projects on GitHub: https://github.com/Nanakwame535";
    }
    
    if (input.includes('cyber') || input.includes('security')) {
      return "Nana is passionate about cybersecurity updates and digital protection. He stays current with emerging threats and implements robust security measures to protect systems and data.";
    }
    
    if (input.includes('contact') || input.includes('email') || input.includes('hire')) {
      return "You can reach Nana at 2gamensah@gmail.com or connect with him on GitHub: https://github.com/Nanakwame535. He's always interested in new opportunities in IT and cybersecurity!";
    }
    
    if (input.includes('soccer') || input.includes('football') || input.includes('hobby')) {
      return "When he's not working on cybersecurity, Nana enjoys watching soccer. It's his favorite way to relax and stay entertained during leisure time!";
    }
    
    if (input.includes('fact check') || input.includes('fact checking')) {
      return "The Fact Checking Website project demonstrates Nana's ability to work with data verification, web scraping, and building reliable information systems using Python and web technologies.";
    }
    
    return "I'm Nana's portfolio assistant! I can tell you about his skills in Java, Python, SQL, cybersecurity projects, fact checking website, or how to contact him. What would you like to know?";
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about Nana's skills, projects, or experience..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;