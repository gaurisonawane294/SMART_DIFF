// // ⭐ KNOWLEDGE BASE — MULTI LANGUAGE (EN + HI + MR)

// export type Rule = {
//   keywords: string[];
//   responses: {
//     en: string;
//     hi: string;
//     mr: string;
//   };
// };

// export const rules: Rule[] = [

//   // ✅ GREETING
//   {
//     keywords: [
//       // English
//       "hi", "hello", "hey",

//       // Hindi
//       "नमस्ते", "नमस्कार", "हेलो",

//       // Marathi
//       "नमस्कार", "हॅलो"
//     ],
//     responses: {
//       en: "Hi 👋 How can I help you?",
//       hi: "नमस्ते 👋 मैं आपकी कैसे मदद कर सकता हूँ?",
//       mr: "नमस्कार 👋 मी तुम्हाला कशी मदत करू शकतो?"
//     }
//   },

//   // ✅ SUPPORTED FILES
//   {
//     keywords: [
//       // English
//       "supported",
//       "file type",
//       "format",
//       "which files",
//       "what files",
//       "allowed files",
//       "can i upload",
//       "which file format",
//       "supported files",

//       // Hindi
//       "कौन सी फाइल",
//       "कौनसी फाइल",
//       "कौन से फाइल",
//       "फाइल प्रकार",
//       "फाइल टाइप",
//       "कौन सा फॉर्मेट",
//       "समर्थित फाइल",
//       "अपलोड कर सकते",
//       "फाइल कौनसी",

//       // Marathi
//       "कोणती फाइल",
//       "कोणत्या फाइल",
//       "फाइल प्रकार",
//       "फाइल टाइप",
//       "कोणता फॉरमॅट",
//       "समर्थित फाइल",
//       "अपलोड करू शकतो",
//       "कुठली फाइल"
//     ],
//     responses: {
//       en: "Supported formats: PDF, Excel, Images and Text files.",
//       hi: "समर्थित फाइल: PDF, Excel, Images और Text.",
//       mr: "समर्थित फाइल: PDF, Excel, Images आणि Text."
//     }
//   },

//   // ✅ STEPS / PROCESS
//   {
//     keywords: [
//       // English
//       "steps", "how to use", "process", "procedure", "working",

//       // Hindi
//       "कैसे उपयोग", "प्रक्रिया", "स्टेप्स", "कैसे काम करता",

//       // Marathi
//       "कसे वापरायचे", "प्रक्रिया", "स्टेप्स", "कसे काम करते"
//     ],
//     responses: {
//       en: "Steps:\n1️⃣ Upload first file\n2️⃣ Upload second file\n3️⃣ Click compare\n4️⃣ View results",
//       hi: "स्टेप्स:\n1️⃣ पहली फाइल अपलोड करें\n2️⃣ दूसरी फाइल अपलोड करें\n3️⃣ Compare क्लिक करें",
//       mr: "स्टेप्स:\n1️⃣ पहिली फाइल अपलोड करा\n2️⃣ दुसरी फाइल अपलोड करा\n3️⃣ Compare क्लिक करा"
//     }
//   },

//   // ✅ FILE COMPARISON INFO
//   {
//     keywords: [
//       // English
//       "compare", "comparison",

//       // Hindi
//       "तुलना", "फाइल तुलना",

//       // Marathi
//       "तुलना", "फाइल तुलना"
//     ],
//     responses: {
//       en: "File comparison checks differences between two files.",
//       hi: "फाइल तुलना दो फाइलों के अंतर दिखाती है।",
//       mr: "फाइल तुलना दोन फाइलमधील फरक दाखवते."
//     }
//   },

//   // ✅ DEVELOPER INFO
//   {
//     keywords: [
//       // English
//       "developer", "who developed", "who made",

//       // Hindi
//       "किसने बनाया", "डेवलपर", "किसने विकसित किया",

//       // Marathi
//       "कोणी बनवले", "डेव्हलपर", "कोणी विकसित केले"
//     ],
//     responses: {
//       en: "This File Comparison Tool was developed by a Computer Engineering student.",
//       hi: "यह प्रोजेक्ट कंप्यूटर इंजीनियरिंग छात्र द्वारा विकसित किया गया है।",
//       mr: "हा प्रोजेक्ट कॉम्प्युटर इंजिनिअरिंग विद्यार्थ्याने विकसित केला आहे."
//     }
//   },

//   // ✅ UPLOAD ERROR
//   {
//     keywords: [
//       // English
//       "upload error", "file not uploading", "error", "upload problem",

//       // Hindi
//       "अपलोड एरर", "फाइल अपलोड नहीं", "अपलोड समस्या",

//       // Marathi
//       "अपलोड एरर", "फाइल अपलोड होत नाही", "अपलोड समस्या"
//     ],
//     responses: {
//       en: "If upload fails, upload a screenshot or contact support email.",
//       hi: "यदि अपलोड विफल हो जाए तो स्क्रीनशॉट अपलोड करें।",
//       mr: "अपलोड फेल झाल्यास स्क्रीनशॉट अपलोड करा."
//     }
//   },

//   // ✅ CONTACT / EMAIL
//   {
//     keywords: [
//       // English
//       "email", "contact", "support",

//       // Hindi
//       "ईमेल", "संपर्क", "सपोर्ट",

//       // Marathi
//       "ईमेल", "संपर्क", "सपोर्ट"
//     ],
//     responses: {
//       en: "Contact support: aditisonawane10@gmail.com",
//       hi: "सपोर्ट से संपर्क करें: aditisonawane10@gmail.com",
//       mr: "सपोर्ट संपर्क: aditisonawane10@gmail.com"
//     }
//   },

//   // ✅ HELP
//   {
//     keywords: [
//       // English
//       "help", "what can you do",

//       // Hindi
//       "मदद", "आप क्या कर सकते",

//       // Marathi
//       "मदत", "तू काय करू शकतो"
//     ],
//     responses: {
//       en: "Ask about supported files, comparison steps, upload issues or contact support.",
//       hi: "आप फाइल सपोर्ट या समस्या के बारे में पूछ सकते हैं।",
//       mr: "तुम्ही फाइल सपोर्ट किंवा समस्या विचारू शकता."
//     }
//   },

//   // ✅ PRICE
//   {
//     keywords: [
//       // English
//       "price", "cost",

//       // Hindi
//       "कीमत", "मूल्य",

//       // Marathi
//       "किंमत", "दर"
//     ],
//     responses: {
//       en: "This tool is free.",
//       hi: "यह टूल मुफ्त है।",
//       mr: "हे टूल मोफत आहे."
//     }
//   }

// ];


//new code 29may


export const rules = [
  {
    keywords: ["compare", "comparison", "diff", "difference"],
    responses: {
      en: "You can compare different files using SmartDiff tool like PDF, Excel, images, text, code, and URLs.",
      hi: "आप SmartDiff टूल से फाइल तुलना कर सकते हैं।",
      mr: "तुम्ही SmartDiff टूलने फाइल तुलना करू शकता."
    }
  },



 {
    keywords: ["Formats","formats","type","file","supported"],
    responses: {
      en: "Supports multiple formats including PDF, Excel, images, text, code, and URLs.”",
      hi: "यह पीडीएफ, एक्सेल, इमेज, टेक्स्ट, कोड और यूआरएल सहित कई फॉर्मेट को सपोर्ट करता है।",
      mr: "पीडीएफ, एक्सेल, प्रतिमा, मजकूर, कोड आणि यूआरएल यांसारख्या अनेक फॉरमॅट्सना समर्थन देते."
    }
  },


  {
    keywords: ["upload", "screenshot", "image"],
    responses: {
      en: "You can upload a screenshot using the 📸 button.",
      hi: "आप 📸 बटन से स्क्रीनशॉट अपलोड कर सकते हैं।",
      mr: "तुम्ही 📸 बटन वापरून स्क्रीनशॉट अपलोड करू शकता."
    }
  },
  {
    keywords: ["price", "pricing", "cost", "demo"],
    responses: {
      en: "This tool is free you can use anytime.",
      hi: "यह टूल मुफ्त है, आप इसे कभी भी इस्तेमाल कर सकते हैं।",
      mr: "हे साधन मोफत आहे, तुम्ही ते कधीही वापरू शकता."
    }
  },
  {
    keywords: ["support", "help", "issue", "problem","query"],
    responses: {
      en: "If you have any questions, feel free to contact us via smartdiffassit@gmail.com",
      hi: "यदि आपके कोई प्रश्न हैं, तो कृपया smartdiffassit@gmail.com के माध्यम से हमसे संपर्क करें।",
      mr: "तुम्हाला काही प्रश्न असल्यास, smartdiffassit@gmail.com द्वारे आमच्याशी संपर्क साधा."
    }
  }
];