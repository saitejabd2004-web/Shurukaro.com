// 1. Handle Idea Submission
document.getElementById('ideaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Hide the form and show success message
    this.classList.add('hidden');
    document.getElementById('formFeedback').classList.remove('hidden');
    
    console.log("Business Idea Submitted:", {
        name: document.getElementById('bizName').value,
        industry: document.getElementById('industry').value,
        desc: document.getElementById('description').value
    });
});

// 2. AI Chat Toggle Logic
const chatBox = document.getElementById('aiChat');
const toggleBtn = document.getElementById('toggleChat');

toggleBtn.addEventListener('click', () => {
    chatBox.classList.toggle('hidden');
});

// 3. Simple AI Chat Logic
document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const inputField = document.getElementById('userInput');
    const chatContent = document.getElementById('chatMessages');
    const userText = inputField.value;

    if (userText.trim() === "") return;

    // Add User Message
    const userDiv = document.createElement('p');
    userDiv.className = 'user-msg';
    userDiv.innerText = userText;
    chatContent.appendChild(userDiv);

    inputField.value = "";

    // Simulate AI Response after 1 second
    setTimeout(() => {
        const botDiv = document.createElement('p');
        botDiv.className = 'bot-msg';
        botDiv.innerText = getBotResponse(userText);
        chatContent.appendChild(botDiv);
        chatContent.scrollTop = chatContent.scrollHeight;
    }, 1000);
}

// Basic Keyword Response Logic
function getBotResponse(text) {
    const t = text.toLowerCase();
    if (t.includes("hello")) return "Hi there! Ready to start a business?";
    if (t.includes("legal")) return "For legal setup, you should first decide if you need an LLC or a Corporation.";
    if (t.includes("funding")) return "Funding usually comes from Bootstrapping, Angel Investors, or VCs.";
    return "That sounds interesting! You should research the market demand for that first.";
}
const words = ["with confidence.", "right now.", "globally.", "today."];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
  currentWord = words[i];
  if (isDeleting) {
    document.getElementById("animatedText").textContent = currentWord.substring(0, j - 1);
    j--;
    if (j == 0) {
      isDeleting = false;
      i++;
      if (i == words.length) i = 0;
    }
  } else {
    document.getElementById("animatedText").textContent = currentWord.substring(0, j + 1);
    j++;
    if (j == currentWord.length) {
      isDeleting = true;
      setTimeout(type, 2000); // Pause at the end of the word
      return;
    }
  }
  setTimeout(type, isDeleting ? 100 : 200);
}

// Start the animation when the page loads
document.addEventListener("DOMContentLoaded", type);