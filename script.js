// Função para carregar os itens do cardápio
function loadMenuItems() {
    const menuContainer = document.getElementById('menuItems');
    
    if (!menuContainer) return;
    
    menuContainer.innerHTML = menuData.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="Pizza ${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">R$ ${item.price.toFixed(2)}</div>
            </div>
        </div>
    `).join('');
}

// Menu mobile
function setupMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav ul');

    if (mobileMenu && nav) {
        mobileMenu.addEventListener('click', () => {
            nav.classList.toggle('show');
        });
    }
}

// Form submission
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Coletar dados do formulário
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };
            
            // Aqui você normalmente enviaria os dados para um servidor
            // Por enquanto, apenas mostraremos um alerta
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contactForm.reset();
        });
    }
}

// Smooth scrolling para links internos
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile após clicar em um link
                if (window.innerWidth <= 768) {
                    const nav = document.querySelector('nav ul');
                    if (nav) {
                        nav.classList.remove('show');
                    }
                }
            }
        });
    });
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    loadMenuItems();
    setupMobileMenu();
    setupContactForm();
    setupSmoothScrolling();
});

// Adicionar classe ao header quando scrollar
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(196, 30, 58, 0.95)';
    } else {
        header.style.background = 'var(--primary-color)';
    }
});