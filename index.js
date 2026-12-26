console.log('SITE CARREGADO COM SUCESSO!')
const track = document.querySelector('.hero-slides');
const slides = document.querySelectorAll('.hero-slide');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const dots = document.querySelectorAll('.carousel-dot');

let currentIndex = 0;

function updateCarousel(index) {
    if (!track || slides.length === 0) return;
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        updateCarousel(currentIndex - 1);
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        updateCarousel(currentIndex + 1);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => updateCarousel(index));
});

// Ao clicar em "Pedir" no cardápio ou hero, atualiza o item selecionado na seção de pedido
const itemSelecionadoEl = document.getElementById('item-selecionado');
const whatsappLink = document.getElementById('whatsapp-link');
const pedidoTriggers = document.querySelectorAll('[data-pedido]');

pedidoTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
        const pedido = trigger.getAttribute('data-pedido');
        if (!pedido) return;

        if (itemSelecionadoEl) {
            itemSelecionadoEl.innerHTML = `<strong>Item selecionado:</strong> ${pedido}`;
        }
        if (whatsappLink) {
            const msg = encodeURIComponent(`Olá! Quero pedir no Viking Burguer: ${pedido}`);
            whatsappLink.href = `https://wa.me/5511999999999?text=${msg}`;
        }
    });
});

// Neve leve para o clima natalino
const snowLayer = document.querySelector('.snow-layer');
if (snowLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 42; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        const size = 2.5 + Math.random() * 4.5;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.opacity = `${0.25 + Math.random() * 0.6}`;
        flake.style.setProperty('--drift', `${-40 + Math.random() * 80}px`);
        flake.style.animationDuration = `${7 + Math.random() * 10}s`;
        flake.style.animationDelay = `${-Math.random() * 12}s`;
        snowLayer.appendChild(flake);
    }
}

const navLinks = document.querySelectorAll('nav a')
const heroButtons = document.querySelectorAll('.buttons a')
const sections = document.querySelectorAll('section')

function trocarSecao(id){

    sections.forEach(section => {

        section.style.opacity = '0'
        section.style.transform = 'translateY(20px)'

        setTimeout(() => {
            section.style.display = 'none'
        }, 300)

    })

    const target = document.getElementById(id)

    setTimeout(() => {

        target.style.display = 'block'

        setTimeout(() => {

            target.style.opacity = '1'
            target.style.transform = 'translateY(0)'

        }, 50)

    }, 300)

}

sections.forEach(section => {

    section.style.transition = '0.4s ease'
    section.style.opacity = '0'
    section.style.transform = 'translateY(20px)'
    section.style.display = 'none'

})

const inicio = document.getElementById('inicio')

inicio.style.display = 'flex'

setTimeout(() => {

    inicio.style.opacity = '1'
    inicio.style.transform = 'translateY(0)'

}, 100)

function ativarLinks(links){

    links.forEach(link => {

        link.addEventListener('click', (e) => {

            e.preventDefault()

            const id = link.getAttribute('href').replace('#', '')

            trocarSecao(id)

        })

    })

}

ativarLinks(navLinks)
ativarLinks(heroButtons)
    