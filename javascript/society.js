document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat');
    const usernameInput = document.getElementById('username');
    const messageInput = document.getElementById('message');
    const sendBtn = document.getElementById('sendBtn');

    let messages = JSON.parse(localStorage.getItem('communityMessages')) || [];

    function renderMessages() {
        chatBox.innerHTML = '';
        messages.forEach(msg => {
            const div = document.createElement('div');
            div.classList.add('chat-message');
            div.innerHTML = `<strong>${msg.username}:</strong> ${msg.message}`;
            chatBox.appendChild(div);
        });
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    sendBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        const message = messageInput.value.trim();

        if(!username || !message) {
            alert('Введите имя и сообщение!');
            return;
        }

        const newMessage = { username, message };
        messages.push(newMessage);
        localStorage.setItem('communityMessages', JSON.stringify(messages));

        messageInput.value = '';
        renderMessages();
    });

    renderMessages();
});

