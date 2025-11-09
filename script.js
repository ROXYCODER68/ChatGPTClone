//===============================
// ChatGPT Clone - Chat Logic (3.0)
//================================

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");

sendBtn.addEventListener("click", sendMessage)

userInput.addEventListener("keypress", (e) => {
  if (e.key === "ENTER") sendMessage();
})

//===============================
// Function: sendMessage()
//================================
function sendMessage() {
  const text = userInput.value.trim();
  if (text === "") return;

  //Create user message bubble
  const userMsg = document.createElement("div");
  userMsg.classList.add("message", "user-message");
  userMsg.textContent = text;
  chatWindow.appendChild(userMsg);

  //Automatically Scroll Down to show new message
  chatWindow.scrollTop = chatWindow.scrollHeight;

  // Clear input box
  userInput.value = "";

  //Show bot typing simulation
  const typingMsg = document.createElement("div");
  typingMsg.classList.add("message", "bot-message");
  typingMsg.textContent = "Typing...";
  chatWindow.appendChild(typingMsg);
  //Automatically Scroll Down to show new message
  chatWindow.scrollTop = chatWindow.scrollHeight;


  // Simulate delay before bot reply
  setTimeout(() => {
    typingMsg.textContent = "🤖 " + getBotReply();
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }, 1000)
}

function getBotReply() {
  const replies = [
    "That's interesting",
    "Tell me more...",
    "Nice! Let's continue",
    "I'm here to help you learn.",
    "Sounds great! what next?"
  ];

  //Pick a random reply from list
  return replies[Math.floor(Math.random() * replies.length)];
}
