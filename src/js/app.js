import '../css/style.css';
import Collapse from './Collapse';

document.addEventListener('DOMContentLoaded', () => {
    const containers = document.querySelectorAll('.collapsible-container');
    
    containers.forEach(container => {
        new Collapse(container);
    });
});
