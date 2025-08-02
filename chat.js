function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (message === "") return;

  // Show user message
  appendMessage("user", message);

  // Clear input
  input.value = "";

  // Simulate bot typing delay
  setTimeout(() => {
    const response = generateResponse(message);
    appendMessage("bot", response);
  }, 800);
}

function appendMessage(sender, text) {
  const chatBody = document.getElementById("chatBody");
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender === "user" ? "user-msg" : "bot-msg");
  msgDiv.textContent = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight; // auto scroll to bottom
}

function generateResponse(input) {
  // Dummy AI response logic
  const lower = input.toLowerCase();
  if (lower.includes("hello")) return "Hello! I'm your smart assistant. Ask me anything. How can I assist you?";
  if (lower.includes("your name")) return " I'm your custom smart Chatbot UI!";
  if (lower.includes("how are you")) return "I'm functioning perfectly! How about you?";
   if (lower.includes("who are you")) return "I'm an AI chatbot";
  if (lower.includes("who created you")) return "I was created by A. MOHAMMED YASAR!";
  if (lower.includes("what can you do")) return "I can chat with you, answer questions, and help you learn code!";
  if (lower.includes("bye")) return "Goodbye! Have a great day Hope I helped you today.!";
  //Coding helps
  if (lower.includes("html")) return "HTML is used to build the structure of web pages.";
  if (lower.includes("css")) return "CSS is used to style HTML elements. Want examples?";
  if (lower.includes("javascript")) return "JavaScript makes your websites interactive. I can give examples!";
  if (lower.includes("python")) return "Python is a beginner-friendly language. Want basic or advanced code?";
  // === Searching / Websites ===
  if (lower.includes("search") || lower.includes("website")) return "You can use Google, MDN Web Docs, or W3Schools for trustworthy coding info.";
  if (lower.includes("best site for coding")) return "Some great sites: freeCodeCamp, GeeksForGeeks, MDN, Stack Overflow.";
  // === Games ===
  if (lower.includes("game") ||lower.includes("games")) return "Do you want game ideas or game code examples? I can help with both!";
  if (lower.includes("fighting game")) return "A fighting game needs HTML canvas + JavaScript logic. Want a sample code?";

  return "Sorry, I didn’t understand that. Try asking something else.";
}
