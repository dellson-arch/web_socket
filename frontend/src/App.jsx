import { useState, useRef, useEffect } from "react"
import { io } from "socket.io-client"
import "./App.css"

function App() {
  const [socket, setSocket] = useState(null)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Kya re mombatti kaisi hai?",
      timestamp: new Date().toLocaleTimeString(),
      sender: "bot",
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef(null)

  useEffect(() => {
    const socketInstance = io("http://localhost:3000")
    setSocket(socketInstance)

    socketInstance.on("ai-message-response", (response) => {
      setIsTyping(false)
      const botMessage = {
        id: Date.now() + 1,
        text: response,
        timestamp: new Date().toLocaleTimeString(),
        sender: "bot",
      }
      setMessages((prev) => [...prev, botMessage])
    })

    return () => {
      socketInstance.disconnect()
    }
  }, [])

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = () => {
    if (inputMessage.trim() === "") return

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString(),
      sender: "user",
    }
    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    if (socket) {
      socket.emit("ai-message", inputMessage)
    }

    setInputMessage("")
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend()
  }

  return (
    <div className="app">
      <div className="chat-wrapper">
        <div className="chat-header">
          <div className="bot-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7H9V9H21ZM3 19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V11H3V19ZM5 13H19V19H5V13Z" />
            </svg>
          </div>
          <div className="header-info">
            <h1>Pashupati Bot</h1>
            <p></p>
            <div className="creator-credit">Made by Nayan • Inspired by "Arundhati ek anokhi kahani"</div>
          </div>
        </div>

        <div className="chat-container" ref={chatContainerRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
              {msg.sender === "bot" && (
                <div className="message-avatar bot-avatar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7H9V9H21ZM3 19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V11H3V19ZM5 13H19V19H5V13Z" />
                  </svg>
                </div>
              )}

              <div className={`message ${msg.sender}`}>
                <div className="message-text">{msg.text}</div>
                <span className="timestamp">{msg.timestamp}</span>
              </div>

              {msg.sender === "user" && (
                <div className="message-avatar user-avatar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" />
                  </svg>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="message-wrapper bot">
              <div className="message-avatar bot-avatar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7H9V9H21ZM3 19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V11H3V19ZM5 13H19V19H5V13Z" />
                </svg>
              </div>
              <div className="message bot">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="input-container">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Type your message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button onClick={handleSend} disabled={!inputMessage.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12L2.01 3L2 10L17 12L2 14L2.01 21Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App















//important hai reading purpose 


// import React, { useState, useRef, useEffect } from "react"; 
// // React se hooks import kiye — useState for state, useRef for DOM reference, useEffect for lifecycle

// import { io } from "socket.io-client"; 
// // socket.io ka client side version import kiya

// import "./App.css"; 
// // CSS file import ki styling ke liye

// function App() {
//   const [socket, setSocket] = useState(null); 
//   // socket connection ko store karne ke liye state (shuru me null)

//   const [messages, setMessages] = useState([
//     // Messages array — starting me ek bot ka welcome message
//     {
//       id: 1, 
//       text: "Hello! How can I assist you today?", 
//       timestamp: new Date().toLocaleTimeString(), // current time string
//       sender: "bot", // bot sender
//     },
//   ]);

//   const [inputMessage, setInputMessage] = useState(""); 
//   // user ke likhe hue message ko store karne ke liye state

//   const chatContainerRef = useRef(null); 
//   // chat container ka reference taaki scroll ko control kar sakein

//   useEffect(() => {
//     // Component mount hote hi yeh chalega

//     const socketInstance = io("http://localhost:3000"); 
//     // backend pe socket connect kiya (localhost:3000)

//     setSocket(socketInstance); 
//     // socket instance ko state me store kiya

//     socketInstance.on("ai-message-response", (response) => {
//       // jab backend se "ai-message-response" event aaye
//       const botMessage = {
//         id: Date.now() + 1, // unique id
//         text: response, // backend se aaya hua text
//         timestamp: new Date().toLocaleTimeString(), // time stamp
//         sender: "bot", // bot ka sender type
//       };
//       setMessages((prev) => [...prev, botMessage]); 
//       // previous messages me naya bot message add kiya
//     });

//     return () => {
//       socketInstance.disconnect(); 
//       // jab component unmount ho to socket disconnect karo
//     };
//   }, []); 
//   // Empty dependency array => sirf component mount par chalega

//   useEffect(() => {
//     // Jab bhi messages change hote hain
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTop =
//         chatContainerRef.current.scrollHeight; 
//       // chat container ko bottom tak scroll kar do
//     }
//   }, [messages]); 
//   // dependency: messages — messages update hone par scroll kare

//   const handleSend = () => {
//     // user ke message bhejne ka kaam karega
//     if (inputMessage.trim() === "") return; 
//     // agar blank space ya empty hai to return

//     const userMessage = {
//       id: Date.now(), // unique id
//       text: inputMessage, // input box ka content
//       timestamp: new Date().toLocaleTimeString(), // time
//       sender: "user", // user type
//     };
//     setMessages((prev) => [...prev, userMessage]); 
//     // state me naya user message add kiya

//     if (socket) {
//       socket.emit("ai-message", inputMessage); 
//       // backend ko message bheja "ai-message" event ke saath
//     }

//     setInputMessage(""); 
//     // input box clear kar diya
//   };

//   const handleKeyPress = (e) => {
//     // agar user Enter dabata hai to message bhej do
//     if (e.key === "Enter") handleSend();
//   };

//   return (
//     <div className="app">
//       {/* Chat messages area */}
//       <div className="chat-container" ref={chatContainerRef}>
//         {messages.map((msg) => (
//           // Har message ke liye ek bubble render hoga
//           <div key={msg.id} className={`message ${msg.sender}`}>
//             <div>{msg.text}</div> 
//             {/* Message ka actual text */}
//             <span className="timestamp">{msg.timestamp}</span> 
//             {/* Time stamp */}
//           </div>
//         ))}
//       </div>

//       {/* Input + Send button area */}
//       <div className="input-container">
//         <input
//           type="text"
//           placeholder="Type your message..."
//           value={inputMessage} 
//           // state ka value
//           onChange={(e) => setInputMessage(e.target.value)} 
//           // jab user type kare to state update ho
//           onKeyPress={handleKeyPress} 
//           // Enter press detect kare
//         />
//         <button onClick={handleSend}>Send</button> 
//         {/* Send button click hone par handleSend */}
//       </div>
//     </div>
//   );
// }

// export default App; 
// // App component ko export kiya
