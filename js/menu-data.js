// Dados do cardápio
const menuData = [
    {
        id: 1,
        name: "Margherita",
        description: "Molho de tomate, mussarela, manjericão fresco e azeite de oliva.",
        price: 39.90,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Pepperoni",
        description: "Molho de tomate, mussarela e pepperoni fatiado.",
        price: 44.90,
        image: "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Quatro Queijos",
        description: "Mussarela, gorgonzola, parmesão e provolone.",
        price: 47.90,
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Calabresa",
        description: "Molho de tomate, mussarela, calabresa fatiada e cebola.",
        price: 42.90,
        image: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Frango com Catupiry",
        description: "Molho de tomate, mussarela, frango desfiado e catupiry.",
        price: 46.90,
        image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Portuguesa",
        description: "Molho de tomate, mussarela, presunto, ovos, cebola e azeitonas.",
        price: 49.90,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
];

// Função para carregar os itens do cardápio
function loadMenuItems() {
    const menuContainer = document.getElementById('menuItems');
    
    if (!menuContainer) {
        console.error('Container do cardápio não encontrado!');
        return;
    }
    
    // Gerar HTML para cada item do cardápio
    const menuHTML = menuData.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="Pizza ${item.name}" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
        </div>
    `).join('');
    
    menuContainer.innerHTML = menuHTML;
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