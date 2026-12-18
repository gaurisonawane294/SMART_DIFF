// import React, { useState, useEffect, useRef } from "react";
// import { rules } from "./knowledgeBase";
// import "./chatbot.css";


// export const getBotResponse = (
//   userInput: string,
//   selectedLanguage: "en" | "hi" | "mr"
// ) => {

//   const message = userInput.toLowerCase();

//   const matchedRule = rules.find(rule =>
//     rule.keywords.some(keyword =>
//       message.includes(keyword.toLowerCase())
//     )
//   );

//   // If match found
//   if (matchedRule) {
//     const reply = matchedRule.responses[selectedLanguage];

//     // 🎤 Speak response
//     speakText(reply, selectedLanguage);

//     return reply;
//   }

//   // Default response
//   const defaultReply = {
//     en: "How can I help you?",
//     hi: "मैं आपकी कैसे मदद कर सकता हूँ?",
//     mr: "मी तुम्हाला कशी मदत करू शकतो?"
//   };

//   speakText(defaultReply[selectedLanguage], selectedLanguage);
//   return defaultReply[selectedLanguage];
// };

// type Language = "en" | "hi" | "mr";

// interface Message {
//   text: string;
//   sender: "user" | "bot";
// }

// declare global {
//   interface Window {
//     webkitSpeechRecognition: any;
//   }
// }

// const Chatbot: React.FC = () => {
//   const [language, setLanguage] = useState<Language>("en");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState<string>("");
//   const [typing, setTyping] = useState<boolean>(false);
//   const [isOpen, setIsOpen] = useState<boolean>(false);
//   const [showLang, setShowLang] = useState<boolean>(false);

//   const recognitionRef = useRef<any>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // 🌍 Translations
//   const translations = {
//     en: {
//       welcome: "Hi 👋 How can I help you?",
//       placeholder: "Type your message..."
//     },
//     hi: {
//       welcome: "नमस्ते 👋 मैं आपकी कैसे मदद कर सकता हूँ?",
//       placeholder: "अपना संदेश लिखें..."
//     },
//     mr: {
//       welcome: "नमस्कार 👋 मी तुम्हाला कशी मदत करू शकतो?",
//       placeholder: "तुमचा संदेश टाका..."
//     }
//   };

//   const t = translations[language];

//   useEffect(() => {
//     setMessages([{ text: t.welcome, sender: "bot" }]);
//   }, [language]);

//   // 🔊 Text to Speech
//   const speak = (text: string) => {
//     const speech = new SpeechSynthesisUtterance(text);
//     speech.lang =
//       language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-US";
//     window.speechSynthesis.speak(speech);
//   };

//   // 🎤 Speech to Text
//   const startListening = () => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("Speech Recognition not supported in this browser");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang =
//       language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-US";

//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       sendMessage(transcript);
//     };

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   // 📸 Screenshot Upload (JPG only)
//   const handleScreenshotUpload = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.includes("jpeg") && !file.type.includes("jpg")) {
//       alert("Only JPG screenshot allowed");
//       return;
//     }

//     const imageUrl = URL.createObjectURL(file);

//     setMessages((prev) => [
//       ...prev,
//       { text: "📸 Screenshot uploaded", sender: "user" },
//       { text: imageUrl, sender: "user" },
//       {
//         text:
//           language === "en"
//             ? "Thanks! Our team will check your issue. If not resolved, contact support@yourproject.com"
//             : language === "hi"
//             ? "धन्यवाद! हमारी टीम आपकी समस्या देखेगी।"
//             : "धन्यवाद! आमची टीम तुमची समस्या तपासेल。",
//         sender: "bot"
//       }
//     ]);
//   };

//   // 🤖 Bot reply logic from knowledge base
// const getBotReply = (text: string): string => {
//   const lower = text.toLowerCase();

//   for (const rule of rules) {
//     if (rule.keywords.some((k) => lower.includes(k))) {
//       return rule.responses[language];
//     }
//   }

//   return language === "en"
//     ? "Sorry, I didn't understand."
//     : language === "hi"
//     ? "माफ करें, मुझे समझ नहीं आया।"
//     : "मला समजले नाही.";
// };

//   // ✉ Send message
//   const sendMessage = (text: string) => {
//     if (!text.trim()) return;

//     const newMessages = [...messages, { text, sender: "user" }];
//     setMessages(newMessages);
//     setInput("");
//     setTyping(true);

//     setTimeout(() => {
//       const reply = getBotReply(text);
//       setMessages([...newMessages, { text: reply, sender: "bot" }]);
//       setTyping(false);
//       speak(reply);
//     }, 1000);
//   };

//   return (
//     <>
//       <div className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
//         💬
//       </div>

//       {isOpen && (
//         <div className="chat-container">
//           <div className="chat-header">
//             <h4>Smart Assistant</h4>
//             <div>
//               <button onClick={() => setShowLang(!showLang)}>🌍</button>
//               <button onClick={() => setIsOpen(false)}>✖</button>
//             </div>
//           </div>

//           {showLang && (
//             <div className="lang-buttons">
//               <button onClick={() => setLanguage("en")}>English</button>
//               <button onClick={() => setLanguage("hi")}>Hindi</button>
//               <button onClick={() => setLanguage("mr")}>Marathi</button>
//             </div>
//           )}

//           <div className="chat-box">
//             {messages.map((msg, i) => (
//               <div key={i} className={msg.sender}>
//                 {msg.text.startsWith("blob:") ? (
//                   <img src={msg.text} width="150" alt="screenshot" />
//                 ) : (
//                   msg.text
//                 )}
//               </div>
//             ))}
//             {typing && <div className="bot">Typing...</div>}
//           </div>

//           <div className="input-area">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder={t.placeholder}
//             />

//             <button onClick={() => sendMessage(input)}>➤</button>
//             <button onClick={startListening}>🎤</button>

//             <button onClick={() => fileInputRef.current?.click()}>📸</button>

//             <input
//               type="file"
//               accept="image/jpeg"
//               ref={fileInputRef}
//               style={{ display: "none" }}
//               onChange={handleScreenshotUpload}
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Chatbot;





// new code

// import React, { useState, useEffect, useRef } from "react";
// import { rules } from "./knowledgeBase";
// import "./chatbot.css";

// type Language = "en" | "hi" | "mr";

// interface Message {
//   text: string;
//   sender: "user" | "bot";
// }

// interface QuickAction {
//   label: { en: string; hi: string; mr: string };
//   message: string;
// }

// const quickActions: QuickAction[] = [
//   { label:{ en:"Compare Files", hi:"फाइल तुलना करें", mr:"फाईल तुलना करा" }, message:"compare files"},
//   { label:{ en:"Upload Screenshot", hi:"स्क्रीनशॉट अपलोड करें", mr:"स्क्रीनशॉट अपलोड करा" }, message:"upload screenshot"},
//   { label:{ en:"Free Tool", hi:"निःशुल्क उपकरण", mr:"मोफत साधन" }, message:"pricing"},
//   { label:{ en:"Customer Support", hi:"ग्राहक सहायता", mr:"ग्राहक सहाय्य" }, message:"support"},
//     { label:{ en:"Formats", hi:"प्रारूप", mr:"स्वरूप" }, message:"Formats"},
//  // { label:{ en:"Start Free Trial", hi:"फ्री ट्रायल शुरू करें", mr:"फ्री ट्रायल सुरू करा" }, message:"free trial"}
// ];

// const Chatbot:React.FC=()=>{

//   const [language,setLanguage]=useState<Language>("en");
//   const [messages,setMessages]=useState<Message[]>([]);
//   const [input,setInput]=useState("");
//   const [typing,setTyping]=useState(false);
//   const [isOpen,setIsOpen]=useState(false);
//   const [showLang,setShowLang]=useState(false);
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   // 🎤 Speech Recognition
//   const recognitionRef = useRef<any>(null);

//   useEffect(()=>{
//     const SpeechRecognition:any = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
//     if(SpeechRecognition){
//       const recognition = new SpeechRecognition();
//       recognition.lang = "en-US";
//       recognition.onresult = (event:any)=>{
//         const voiceText = event.results[0][0].transcript;
//         sendMessage(voiceText);
//       };
//       recognitionRef.current = recognition;
//     }
//   },[]);

//   const startVoiceInput = ()=>{
//     recognitionRef.current?.start();
//   };

//   const translations={
//     en:{welcome:"Hi 👋 Ready to compare your files?\nAsk me anything!",placeholder:"Type your message..."},
//     hi:{welcome:"नमस्ते 👋 क्या आप फाइल तुलना करना चाहते हैं?\nमुझसे कुछ भी पूछें!",placeholder:"अपना संदेश लिखें..."},
//     mr:{welcome:"नमस्कार 👋 तुम्ही फाइल तुलना करू इच्छिता?\nकाहीही विचारा!",placeholder:"तुमचा संदेश टाका..."}
//   };

//   const t=translations[language];

//   useEffect(()=>{ setMessages([{text:t.welcome,sender:"bot"}]); },[language]);

//   const handleScreenshotUpload=(e:React.ChangeEvent<HTMLInputElement>)=>{
//     const file=e.target.files?.[0];
//     if(!file) return;
//     const imageUrl=URL.createObjectURL(file);

//     setMessages(prev=>[
//       ...prev,
//       {text:"📸 Screenshot uploaded",sender:"user"},
//       {text:imageUrl,sender:"user"},
//       {text:"Our team will review your issue.",sender:"bot"}
//     ]);
//   };

// //   const getBotReply=(text:string)=>{
// //     const lower=text.toLowerCase();
// //     for(const rule of rules){
// //       if(rule.keywords.some(k=>lower.includes(k))){
// //         return rule.responses[language];
// //       }
// //     }
// //     return language==="en"
// //       ?"How can I help you?"
// //       :language==="hi"
// //       ?"मैं आपकी कैसे मदद कर सकता हूँ?"
// //       :"मी तुम्हाला कशी मदत करू शकतो?";
// //   };

// const getBotReply = (text: string) => {
//   // 👉 clean + normalize input
//   const cleanedText = text.toLowerCase().replace(/[^\w\s]/g, "");

//   // 👉 split into words
//   const words = cleanedText.split(/\s+/);

//   for (const rule of rules) {
//     for (const keyword of rule.keywords) {

//       // 👉 match partial words also (compare, comparing, compared)
//       if (words.some(word => word.includes(keyword.toLowerCase()))) {
//         return rule.responses[language];
//       }
//     }
//   }

//   // 👉 default reply
//   return language === "en"
//     ? "How can I help you?"
//     : language === "hi"
//     ? "मैं आपकी कैसे मदद कर सकता हूँ?"
//     : "मी तुम्हाला कशी मदत करू शकतो?";
// };

//   const sendMessage=(text:string)=>{
//     if(!text.trim()) return;
//     const newMessages=[...messages,{text,sender:"user"}];
//     setMessages(newMessages);
//     setInput("");
//     setTyping(true);

//     setTimeout(()=>{
//       const reply=getBotReply(text);
//       setMessages([...newMessages,{text:reply,sender:"bot"}]);
//       setTyping(false);
//     },800);
//   };

//   return(
//     <>
//       <div className="chat-toggle" onClick={()=>setIsOpen(!isOpen)}>💬</div>

//       {isOpen&&(
//         <div className="nitro-wrapper">

//           {/* HEADER */}
//           <div className="nitro-header">

//             <div className="lang-box" onClick={()=>setShowLang(!showLang)}>
//               🌐 Language
//             </div>

//             <span className="chat-title">SmartDiff Assistant</span>

//             <button className="close-btn" onClick={()=>setIsOpen(false)}>✖</button>
//           </div>

//           {showLang&&(
//             <div className="lang-popup">
//               <button onClick={()=>setLanguage("en")}>English</button>
//               <button onClick={()=>setLanguage("hi")}>हिन्दी</button>
//               <button onClick={()=>setLanguage("mr")}>मराठी</button>
//             </div>
//           )}

//           <div className="welcome-msg">
//             {t.welcome.split("\n").map((line,i)=><div key={i}>{line}</div>)}
//           </div>

//           <div className="quick-actions">
//             {quickActions.map((btn,i)=>(
//               <button key={i} onClick={()=>sendMessage(btn.message)}>
//                 {btn.label[language]}
//               </button>
//             ))}
//           </div>

//           <div className="chat-box">
//             {messages.map((msg,i)=>(
//               <div key={i} className={msg.sender}>
//                 {msg.text.startsWith("blob:")
//                   ?<img src={msg.text} width="150"/>
//                   :msg.text}
//               </div>
//             ))}
//             {typing&&<div className="bot">Typing...</div>}
//           </div>

//           {/* INPUT AREA */}
//           <div className="input-area">
//             <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder={t.placeholder}/>
//             <button onClick={()=>sendMessage(input)}>➤</button>
//             <button onClick={startVoiceInput}>🎤</button>
//             <button onClick={()=>fileInputRef.current?.click()}>📸</button>
//             <input type="file" accept="image/jpeg" hidden ref={fileInputRef} onChange={handleScreenshotUpload}/>
//           </div>

//         </div>
//       )}
//     </>
//   );
// };
// export default Chatbot;





import React, { useState, useEffect, useRef } from "react";
import { rules } from "./knowledgeBase";
import "./chatbot.css";

type Language = "en" | "hi" | "mr";

interface Message {
  text: string;
  sender: "user" | "bot";
}

interface QuickAction {
  label: { en: string; hi: string; mr: string };
  message: string;
}

const quickActions: QuickAction[] = [
  { label:{ en:"Compare Files", hi:"फाइल तुलना करें", mr:"फाईल तुलना करा" }, message:"compare files"},
  { label:{ en:"Upload Screenshot", hi:"स्क्रीनशॉट अपलोड करें", mr:"स्क्रीनशॉट अपलोड करा" }, message:"upload screenshot"},
  { label:{ en:"Free Tool", hi:"निःशुल्क उपकरण", mr:"मोफत साधन" }, message:"pricing"},
  { label:{ en:"Customer Support", hi:"ग्राहक सहायता", mr:"ग्राहक सहाय्य" }, message:"support"},
  { label:{ en:"Formats", hi:"प्रारूप", mr:"स्वरूप" }, message:"Formats"},
];

const Chatbot:React.FC=()=>{

  const [language,setLanguage]=useState<Language>("en");
  const [messages,setMessages]=useState<Message[]>([]);
  const [input,setInput]=useState("");
  const [typing,setTyping]=useState(false);
  const [isOpen,setIsOpen]=useState(false);
  const [showLang,setShowLang]=useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const recognitionRef = useRef<any>(null);

  // 🎤 Speech Setup
  useEffect(()=>{
    const SpeechRecognition:any =
      window.SpeechRecognition || (window as any).webkitSpeechRecognition;

    if(SpeechRecognition){
      const recognition = new SpeechRecognition();

      recognition.lang = "en-US";
      recognition.continuous = false;      // stop after speaking
      recognition.interimResults = true;   // live typing

      recognition.onresult = (event:any)=>{
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;

          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        // 🔥 LIVE typing in input
        setInput(finalTranscript + interimTranscript);
      };

      recognition.onend = () => {
        // 🔥 auto send after speech stops
        if (input.trim()) {
          sendMessage(input);
        }
      };

      recognitionRef.current = recognition;
    }
  },[input]);

  const startVoiceInput = ()=>{
    if (recognitionRef.current) {
      setInput(""); // clear before speaking
      recognitionRef.current.start();
    }
  };

  // 🔊 Voice reply
  const speak = (text:string)=>{
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const translations={
    en:{welcome:"Hi 👋 Ready to compare your files?\nAsk me anything!",placeholder:"Type your message..."},
    hi:{welcome:"नमस्ते 👋 क्या आप फाइल तुलना करना चाहते हैं?\nमुझसे कुछ भी पूछें!",placeholder:"अपना संदेश लिखें..."},
    mr:{welcome:"नमस्कार 👋 तुम्ही फाइल तुलना करू इच्छिता?\nकाहीही विचारा!",placeholder:"तुमचा संदेश टाका..."}
  };

  const t=translations[language];

  useEffect(()=>{
    setMessages([{text:t.welcome,sender:"bot"}]);
  },[language]);

  const handleScreenshotUpload=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const file=e.target.files?.[0];
    if(!file) return;

    const imageUrl=URL.createObjectURL(file);

    setMessages(prev=>[
      ...prev,
      {text:"📸 Screenshot uploaded",sender:"user"},
      {text:imageUrl,sender:"user"},
      {text:"Our team will review your issue.",sender:"bot"}
    ]);
  };

  const getBotReply = (text: string) => {
    const cleanedText = text.toLowerCase().replace(/[^\w\s]/g, "");
    const words = cleanedText.split(/\s+/);

    for (const rule of rules) {
      for (const keyword of rule.keywords) {
        if (words.some(word => word.includes(keyword.toLowerCase()))) {
          return rule.responses[language];
        }
      }
    }

    return language === "en"
      ? "How can I help you?"
      : language === "hi"
      ? "मैं आपकी कैसे मदद कर सकता हूँ?"
      : "मी तुम्हाला कशी मदत करू शकतो?";
  };

  const sendMessage=(text:string)=>{
    if(!text.trim()) return;

    const newMessages=[...messages,{text,sender:"user"}];
    setMessages(newMessages);
    setInput("");
    setTyping(true);

    // ⚡ INSTANT reply (no delay)
    const reply=getBotReply(text);

    setMessages([...newMessages,{text:reply,sender:"bot"}]);
    speak(reply);
    setTyping(false);
  };

  return(
    <>
      <div className="chat-toggle" onClick={()=>setIsOpen(!isOpen)}>💬HELP</div>

      {isOpen&&(
        <div className="nitro-wrapper">

          <div className="nitro-header">
            <div className="lang-box" onClick={()=>setShowLang(!showLang)}>
              🌐 Language
            </div>

            <span className="chat-title">SmartDiff Assistant</span>

            <button className="close-btn" onClick={()=>setIsOpen(false)}>✖</button>
          </div>

          {showLang&&(
            <div className="lang-popup">
              <button onClick={()=>setLanguage("en")}>English</button>
              <button onClick={()=>setLanguage("hi")}>हिन्दी</button>
              <button onClick={()=>setLanguage("mr")}>मराठी</button>
            </div>
          )}

          <div className="welcome-msg">
            {t.welcome.split("\n").map((line,i)=><div key={i}>{line}</div>)}
          </div>

          <div className="quick-actions">
            {quickActions.map((btn,i)=>(
              <button key={i} onClick={()=>sendMessage(btn.message)}>
                {btn.label[language]}
              </button>
            ))}
          </div>

          <div className="chat-box">
            {messages.map((msg,i)=>(
              <div key={i} className={msg.sender}>
                {msg.text.startsWith("blob:")
                  ?<img src={msg.text} width="150"/>
                  :msg.text}
              </div>
            ))}
            {typing&&<div className="bot">Typing...</div>}
          </div>

          <div className="input-area">
            <input
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=>{
                if(e.key === "Enter"){
                  sendMessage(input);
                }
              }}
              placeholder={t.placeholder}
            />
            <button onClick={()=>sendMessage(input)}>➤</button>
            <button onClick={startVoiceInput}>🎤</button>
            <button onClick={()=>fileInputRef.current?.click()}>📸</button>
            <input
              type="file"
              accept="image/jpeg"
              hidden
              ref={fileInputRef}
              onChange={handleScreenshotUpload}
            />
          </div>

        </div>
      )}
    </>
  );
};

export default Chatbot;