
import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";

const faqData = [
  {
    keywords: ["hello", "hi", "hey", "hii"],
    question: "Hello",
    answer:
      "Hello! 🌸 Welcome to Belle & Bloom. How can I help you today?"
  },
  {
    keywords: ["about", "brand", "belle", "bloom"],
    question: "Tell me about Belle & Bloom",
    answer:
      "Belle & Bloom is a beauty and lifestyle boutique offering cosmetics, skincare, makeup, fragrances and stylish accessories."
  },
  {
    keywords: ["product", "products", "collection", "categories"],
    question: "What products do you offer?",
    answer:
      "We offer a beautiful collection of skincare, makeup, fragrances and fashion accessories. Explore our Products page to discover more!"
  },
  {
    keywords: ["skincare", "skin", "serum", "face"],
    question: "Do you sell skincare products?",
    answer:
      "Yes! We offer skincare products such as face serums and other beauty essentials. Visit our Products page to explore our collection."
  },
  {
    keywords: ["makeup", "lipstick", "foundation", "beauty"],
    question: "Do you sell makeup?",
    answer:
      "Yes! Explore our makeup collection for beauty essentials, including lipsticks and more."
  },
  {
    keywords: ["accessories", "earrings", "jewellery", "jewelry"],
    question: "Do you sell accessories?",
    answer:
      "Yes! We offer stylish accessories to complement your look. Visit our Products page to explore them."
  },
  {
    keywords: ["perfume", "fragrance", "scent"],
    question: "Do you sell perfumes?",
    answer:
      "Yes! Discover our fragrance collection and find a scent that suits your style."
  },
  {
    keywords: ["price", "cost", "pricing", "expensive"],
    question: "How can I check product prices?",
    answer:
      "You can check the price of each product on our Products page. Select a product to view its details."
  },
  {
    keywords: ["cart", "add", "shopping"],
    question: "How do I add products to my cart?",
    answer:
      "Simply visit our Products page, choose your favourite product and click the Add to Cart button."
  },
  {
    keywords: ["order", "checkout", "buy", "purchase"],
    question: "How can I place an order?",
    answer:
      "Add your favourite products to your cart, review your selection and proceed to checkout. You can contact us through WhatsApp if checkout is enabled on your website."
  },
  {
    keywords: ["delivery", "shipping", "ship"],
    question: "How long does delivery take?",
    answer:
      "Please contact our team for delivery availability and estimated delivery times. We don't have a confirmed delivery schedule available here yet."
  },
  {
    keywords: ["return", "refund", "exchange"],
    question: "What is your return policy?",
    answer:
      "For return, refund or exchange information, please contact our team. Our return policy should be confirmed before placing an order."
  },
  {
    keywords: ["contact", "support", "help", "email"],
    question: "How can I contact you?",
    answer:
      "We would love to hear from you! Visit our Contact page to send us your questions."
  },
  {
    keywords: ["thank", "thanks"],
    question: "Thank you",
    answer:
      "You're very welcome! 💗 Thank you for visiting Belle & Bloom. Have a beautiful day!"
  },
  {
    keywords: ["payment", "online payment"],
    question: "What payment methods do you accept?",
    answer:
      "Please contact our team to confirm the available payment methods."
  }
];


const suggestedQuestions = [
  "What products do you offer?",
  "Do you sell skincare products?",
  "How can I place an order?",
  "How can I contact you?"
];

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 🌸 Welcome to Belle & Bloom. I'm your virtual shopping assistant. How can I help you today?"
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isOpen]);

  const getAnswer = (text) => {
    const normalizedText = text.toLowerCase();

    const matchedFAQ = faqData.find((faq) =>
      faq.keywords.some((keyword) =>
        normalizedText.includes(keyword)
      )
    );

    if (matchedFAQ) {
      return matchedFAQ.answer;
    }

    return "I'm sorry, I couldn't find an answer to that question. 💗 Please try asking about our products, skincare, makeup, orders or delivery. You can also visit our Contact page for further assistance.";
  };

  const sendMessage = (messageText = input) => {
    const question = messageText.trim();

    if (!question) return;

    const userMessage = {
      sender: "user",
      text: question
    };

    const botMessage = {
      sender: "bot",
      text: getAnswer(question)
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      botMessage
    ]);

    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "Hello again! 🌸 How can I help you today?"
      }
    ]);
  };

  return (
    <div className="bloom-chatbot">

      {/* Floating Chat Button */}
      {!isOpen && (
        <button
             className="chatbot-toggle"
            onClick={() => setIsOpen(true)}
            aria-label="Open Belle and Bloom chat"
        >
        <span className="chatbot-toggle-icon">B&B</span>
        <span className="chatbot-hover-text">
                 How can we help?
         </span>
         <span className="chatbot-notification"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-brand">
              <div className="chatbot-logo">B&B</div>

              <div>
                <h3>Belle & Bloom</h3>
                <p>
                  <span className="online-dot"></span>
                  Virtual Shopping Assistant
                </p>
              </div>
            </div>

            <div className="chatbot-header-actions">
              <button
                onClick={clearChat}
                title="Clear chat"
                aria-label="Clear chat"
              >
                ↻
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="chatbot-messages">

            <div className="chatbot-date">
              Welcome to Belle & Bloom
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.sender}`}
              >
                {message.sender === "bot" && (
                  <span className="bot-avatar">B&B</span>
                )}

                <div className="message-bubble">
                  {message.text}
                </div>
              </div>
            ))}

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="suggested-questions">
                <p>Quick questions</p>

                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => sendMessage(question)}
                  >
                    {question} <span>↗</span>
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Input Area */}
          <div className="chatbot-input-area">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>

          <div className="chatbot-footer">
            Powered by Belle & Bloom
          </div>

        </div>
      )}

    </div>
  );
}

export default Chatbot;
