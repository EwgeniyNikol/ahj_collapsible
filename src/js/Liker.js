import heartSrc from '../img/heart.png';

export default class Liker {
    constructor(container) {
        this.container = container;
        this.heartImage = heartSrc;
        this.likes = 0;
        
        this.init();
    }
    
    init() {
        this.render();
        this.registerEvents();
    }
    
    render() {
        this.container.innerHTML = `
            <button class="liker-btn">
                <img src="${this.heartImage}" alt="heart" class="liker-heart-icon">
                Like <span class="liker-counter">0</span>
            </button>
            <div class="liker-animation-layer"></div>
        `;
        
        this.button = this.container.querySelector('.liker-btn');
        this.counter = this.container.querySelector('.liker-counter');
        this.animationLayer = this.container.querySelector('.liker-animation-layer');
    }
    
    registerEvents() {
        this.button.addEventListener('click', () => this.createHeart());
    }
    
    createHeart() {
        const heart = document.createElement('img');
        heart.src = this.heartImage;
        heart.classList.add('liker-flying-heart');
        
        const traj = Math.floor(Math.random() * 4) + 1;
        heart.classList.add(`traj-${traj}`);
        
        this.animationLayer.append(heart);
        
        this.likes++;
        this.counter.textContent = this.likes;
        
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }
}