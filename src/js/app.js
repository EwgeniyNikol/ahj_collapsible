import '../css/style.css';
import Collapse from './Collapse';
import CallbackChat from './CallbackChat';
import Liker from './Liker';

document.addEventListener('DOMContentLoaded', () => {
    const collapseContainers = document.querySelectorAll('.collapsible-container');
    collapseContainers.forEach(container => {
        new Collapse(container);
    });

    const chatContainer = document.querySelector('.chat-container');
    new CallbackChat(chatContainer);

    const likerContainer = document.querySelector('.liker-container');
    new Liker(likerContainer);
});