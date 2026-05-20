export default class CallbackChat {
    constructor(container) {
        this.container = container;
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.render();
        this.registerEvents();
    }
    
    render() {
        this.container.innerHTML = `
            <button class="chat-btn">💬</button>
            <div class="chat-form">
                <div class="chat-form-header">
                    <span>Напишите нам</span>
                    <button class="chat-close-btn">✕</button>
                </div>
                <textarea class="chat-textarea" placeholder="Введите ваше сообщение..."></textarea>
                <button class="chat-submit-btn">Отправить</button>
            </div>
        `;
        
        this.button = this.container.querySelector('.chat-btn');
        this.form = this.container.querySelector('.chat-form');
        this.closeBtn = this.container.querySelector('.chat-close-btn');
    }
    
    registerEvents() {
        this.button.addEventListener('click', () => this.open());
        this.closeBtn.addEventListener('click', () => this.close());
    }
    
    open() {
        this.button.classList.add('hidden');
        this.form.classList.add('visible');
        this.isOpen = true;
    }
    
    close() {
        this.button.classList.remove('hidden');
        this.form.classList.remove('visible');
        this.isOpen = false;
    }
}