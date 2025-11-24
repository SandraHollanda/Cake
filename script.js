// Efeito de neve MELHORADO - Mais visível e realista
function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const numberOfFlakes = 50; // Aumentado para mais neve

    for (let i = 0; i < numberOfFlakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        
        // Variar entre diferentes símbolos de neve
        const snowSymbols = ['❄', '❅', '❆', '✻', '✼'];
        snowflake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
        
        const left = Math.random() * 100;
        const animationDuration = 8 + Math.random() * 15; // Mais rápido
        const fontSize = 15 + Math.random() * 25; // Maior
        const delay = Math.random() * 8;
        
        // Alternar entre animações para movimento mais natural
        const animationName = Math.random() > 0.5 ? 'snowfall' : 'snowfall-left';
        
        snowflake.style.left = `${left}%`;
        snowflake.style.fontSize = `${fontSize}px`;
        snowflake.style.animationName = animationName;
        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        
        snowContainer.appendChild(snowflake);
    }
}

// Smooth scroll para links internos
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicializar tudo quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();
    initSmoothScroll();
});

// Controle do Pop-up de Boas-vindas
function closePopup() {
    const popup = document.getElementById('welcome-popup');
    if (popup) {
        popup.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 300);
    }
}

// Mostrar pop-up automaticamente ao carregar a página
window.addEventListener('load', () => {
    const popup = document.getElementById('welcome-popup');
    if (popup) {
        // Garantir que o pop-up seja exibido
        popup.classList.remove('hidden');
        
        // Fechar automaticamente após 8 segundos (opcional)
        // setTimeout(closePopup, 8000);
    }
});

// Fechar pop-up ao clicar fora dele
document.addEventListener('click', (e) => {
    const popup = document.getElementById('welcome-popup');
    if (popup && e.target === popup) {
        closePopup();
    }
});

// Fechar pop-up com tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePopup();
    }
});
