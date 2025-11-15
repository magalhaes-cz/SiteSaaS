// ============================================
// Sleep Confeccões - JavaScript Principal
// ============================================

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroCarousel();
    initProducts();
    initWhatsApp();
    initContactForm();
    initCustomization();
    initCategoryFilters();
});

// ============================================
// Navegação
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // Menu hambúrguer
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Fechar menu ao clicar em link
    if (navMenu) {
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            });
        });
    }
}

// ============================================
// Hero Carrossel
// ============================================
function initHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.getElementById('carouselIndicators');
    
    let currentSlide = 0;
    let autoSlideInterval;

    // Criar indicadores
    if (indicators) {
        slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = 'carousel-indicator';
            indicator.setAttribute('aria-label', `Ir para slide ${index + 1}`);
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => goToSlide(index));
            indicators.appendChild(indicator);
        });
    }

    // Função para ir para um slide específico
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        if (indicators) {
            indicators.children[currentSlide].classList.remove('active');
        }
        
        currentSlide = index;
        if (currentSlide >= slides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = slides.length - 1;
        
        slides[currentSlide].classList.add('active');
        if (indicators) {
            indicators.children[currentSlide].classList.add('active');
        }
        
        resetAutoSlide();
    }

    // Próximo slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // Slide anterior
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Auto slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Pausar auto slide ao passar o mouse
    if (carousel) {
        carousel.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        carousel.addEventListener('mouseleave', startAutoSlide);
    }

    // Iniciar auto slide
    startAutoSlide();
}

// ============================================
// Produtos
// ============================================
function initProducts() {
    loadProducts();
}

function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    
    if (!productsGrid) return;

    const products = JSON.parse(localStorage.getItem('products') || '[]');
    let filteredProducts = products;

    // Aplicar filtro
    if (filter !== 'all') {
        filteredProducts = products.filter(p => p.categoria === filter);
    }

    // Limpar grid
    productsGrid.innerHTML = '';

    // Mostrar mensagem se não houver produtos
    if (filteredProducts.length === 0) {
        if (noProducts) noProducts.style.display = 'block';
        return;
    }

    if (noProducts) noProducts.style.display = 'none';

    // Renderizar produtos
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Animação de entrada
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    // Determinar status do estoque
    let stockClass = 'in-stock';
    let stockText = `${product.quantidade} disponível${product.quantidade !== 1 ? 'eis' : ''}`;
    
    if (product.quantidade === 0) {
        stockClass = 'out-of-stock';
        stockText = 'Fora de estoque';
    } else if (product.quantidade <= 5) {
        stockClass = 'low-stock';
        stockText = `Apenas ${product.quantidade} disponível${product.quantidade !== 1 ? 'eis' : ''}`;
    }

    // Variações
    const variationsHTML = [];
    if (product.cores && product.cores.length > 0) {
        variationsHTML.push(`<div class="product-variations"><strong>Cores:</strong> ${product.cores.map(c => `<span class="variation-tag">${c}</span>`).join('')}</div>`);
    }
    if (product.tamanhos && product.tamanhos.length > 0) {
        variationsHTML.push(`<div class="product-variations"><strong>Tamanhos:</strong> ${product.tamanhos.map(t => `<span class="variation-tag">${t}</span>`).join('')}</div>`);
    }

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.imagem || 'https://via.placeholder.com/400x400?text=Produto'}" 
                 alt="${product.nome}" 
                 loading="lazy"
                 onerror="this.src='https://via.placeholder.com/400x400?text=Produto'">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.nome}</h3>
            <div class="product-price">R$ ${product.preco.toFixed(2)}</div>
            ${variationsHTML.join('')}
            <div class="product-quantity ${stockClass}">${stockText}</div>
            <button class="product-buy-btn" 
                    ${product.quantidade === 0 ? 'disabled' : ''}
                    onclick="buyProduct(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                ${product.quantidade === 0 ? 'Indisponível' : 'Comprar no WhatsApp'}
            </button>
        </div>
    `;

    return card;
}

// Função global para comprar produto
window.buyProduct = function(product) {
    const settings = JSON.parse(localStorage.getItem('settings') || '{}');
    const whatsappNumber = settings.whatsappNumber || '5511999999999';
    
    // Construir mensagem
    let message = `Olá, estou interessado no produto: *${product.nome}*\n\n`;
    message += `*Preço:* R$ ${product.preco.toFixed(2)}\n`;
    message += `*Quantidade disponível:* ${product.quantidade}\n`;
    
    if (product.cores && product.cores.length > 0) {
        message += `*Cores disponíveis:* ${product.cores.join(', ')}\n`;
    }
    
    if (product.tamanhos && product.tamanhos.length > 0) {
        message += `*Tamanhos disponíveis:* ${product.tamanhos.join(', ')}\n`;
    }
    
    message += `\nGostaria de mais informações sobre este produto.`;
    
    // Codificar mensagem para URL
    const encodedMessage = encodeURIComponent(message);
    
    // Criar link do WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');
};

// ============================================
// Filtros de Categoria
// ============================================
function initCategoryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover active de todos
            filterBtns.forEach(b => b.classList.remove('active'));
            // Adicionar active no clicado
            btn.classList.add('active');
            // Filtrar produtos
            const filter = btn.dataset.filter;
            loadProducts(filter);
        });
    });

    // Filtro por categoria ao clicar nos cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            // Ativar filtro correspondente
            filterBtns.forEach(btn => {
                if (btn.dataset.filter === category) {
                    btn.click();
                }
            });
            // Scroll para produtos
            const produtosSection = document.getElementById('produtos');
            if (produtosSection) {
                produtosSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// WhatsApp
// ============================================
function initWhatsApp() {
    const whatsappBtns = document.querySelectorAll('#whatsappBtn, #footerWhatsApp, #contactWhatsApp');
    const settings = JSON.parse(localStorage.getItem('settings') || '{}');
    const whatsappNumber = settings.whatsappNumber || '5511999999999';
    
    const defaultMessage = encodeURIComponent('Olá! Gostaria de mais informações sobre os produtos da Sleep Confeccões.');
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${defaultMessage}`;
    
    whatsappBtns.forEach(btn => {
        if (btn) {
            btn.href = whatsappUrl;
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                window.open(whatsappUrl, '_blank');
            });
        }
    });
}

// ============================================
// Formulário de Contato
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        const settings = JSON.parse(localStorage.getItem('settings') || '{}');
        const whatsappNumber = settings.whatsappNumber || '5511999999999';
        
        // Construir mensagem
        let message = `*Nova Mensagem do Site*\n\n`;
        message += `*Nome:* ${formData.name}\n`;
        message += `*Email:* ${formData.email}\n`;
        message += `*Telefone:* ${formData.phone}\n\n`;
        message += `*Mensagem:*\n${formData.message}`;
        
        // Codificar e abrir WhatsApp
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        // Limpar formulário
        contactForm.reset();
        
        // Mostrar mensagem de sucesso
        alert('Redirecionando para o WhatsApp...');
    });
}

// ============================================
// Personalização de Cores
// ============================================
function initCustomization() {
    const customization = JSON.parse(localStorage.getItem('customization') || '{}');
    
    if (customization.primaryColor) {
        document.documentElement.style.setProperty('--primary-color', customization.primaryColor);
    }
    if (customization.secondaryColor) {
        document.documentElement.style.setProperty('--secondary-color', customization.secondaryColor);
    }
    if (customization.accentColor) {
        document.documentElement.style.setProperty('--accent-color', customization.accentColor);
    }
}

// ============================================
// Lazy Loading de Imagens
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// Smooth Scroll para âncoras
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Adicionar produtos de exemplo (apenas se não houver produtos)
// ============================================
function addSampleProducts() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    
    if (products.length === 0) {
        const sampleProducts = [
            {
                id: '1',
                nome: 'Pijama Feminino Seda Rosa',
                preco: 89.90,
                quantidade: 15,
                categoria: 'Feminino',
                imagem: 'https://via.placeholder.com/400x400/FFB6C1/FFFFFF?text=Pijama+Feminino',
                cores: ['Rosa', 'Azul Claro', 'Branco'],
                tamanhos: ['P', 'M', 'G', 'GG']
            },
            {
                id: '2',
                nome: 'Pijama Masculino Algodão',
                preco: 79.90,
                quantidade: 12,
                categoria: 'Masculino',
                imagem: 'https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=Pijama+Masculino',
                cores: ['Azul', 'Cinza', 'Preto'],
                tamanhos: ['M', 'G', 'GG']
            },
            {
                id: '3',
                nome: 'Pijama Infantil Personagem',
                preco: 59.90,
                quantidade: 8,
                categoria: 'Infantil',
                imagem: 'https://via.placeholder.com/400x400/FFD700/FFFFFF?text=Pijama+Infantil',
                cores: ['Amarelo', 'Rosa', 'Azul'],
                tamanhos: ['4', '6', '8', '10']
            }
        ];
        
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
}

// Executar ao carregar (apenas na página inicial)
if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
    addSampleProducts();
}

