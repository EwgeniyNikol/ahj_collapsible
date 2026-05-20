export default class Collapse {
    constructor(container) {
        this.container = container;
        this.button = container.querySelector('.collapse-btn');
        this.content = container.querySelector('.collapse-content');
        
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.button.addEventListener('click', () => this.toggle());
    }
    
    toggle() {
        if (this.isOpen) {
            this.collapse();
        } else {
            this.expand();
        }
    }
    
    expand() {
        this.content.classList.add('open');
        this.button.classList.add('active');
        this.button.textContent = 'Свернуть';
        this.isOpen = true;
    }
    
    collapse() {
        this.content.classList.remove('open');
        this.button.classList.remove('active');
        this.button.textContent = 'Развернуть';
        this.isOpen = false;
    }
}
