const username = `USER_${Math.random().toString(36).substr(2, 5)}`;

const autoReplies = {
    "hello": "Hey! How can I help you?",
    "hi": "Hi there! What can I do for you?",
    "price": "Prices start from $10, contact us for more info.",
    "help": "Sure! Tell me what you need.",
    "bye": "Goodbye! Have a great day!",
};

function getAutoReply(message) {
    const lowerMsg = message.toLowerCase();
    for (const keyword in autoReplies) {
        if (lowerMsg.includes(keyword)) {
            return autoReplies[keyword];
        }
    }
    return "Sorry, I didn't understand that. Try: hello, price, help, bye";
}

function appendMessage(text, type) {
    const chatBox = document.getElementById('chat-box');
    const div = document.createElement('div');
    div.classList.add('message');
    if (type === 'received') div.classList.add('received');
    div.innerHTML = type === 'sent' ?
        `${text} <strong>:${username}</strong>` :
        `<strong>BOT:</strong> ${text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const messageInput = document.getElementById('message');
    const message = messageInput.value.trim();

    if (message === '') return;

    appendMessage(message, 'sent');
    messageInput.value = '';

    setTimeout(() => {
        const reply = getAutoReply(message);
        appendMessage(reply, 'received');
    }, 600);
}

document.getElementById('message').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') sendMessage();
});