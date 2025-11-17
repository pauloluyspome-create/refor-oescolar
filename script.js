// ========== NAVIGATION ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
        } else {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ========== SMOOTH SCROLL ==========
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

// ========== MODALS ==========
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const subjectModal = document.getElementById('subjectModal');

const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const startNow = document.getElementById('startNow');

const closeLogin = document.getElementById('closeLogin');
const closeRegister = document.getElementById('closeRegister');
const closeSubject = document.getElementById('closeSubject');

const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');

// Open modals
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

registerBtn.addEventListener('click', () => {
    registerModal.classList.add('active');
});

startNow.addEventListener('click', () => {
    registerModal.classList.add('active');
});

// Close modals
closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

closeRegister.addEventListener('click', () => {
    registerModal.classList.remove('active');
});

closeSubject.addEventListener('click', () => {
    subjectModal.classList.remove('active');
});

// Switch between login and register
switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    registerModal.classList.add('active');
});

switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.remove('active');
    loginModal.classList.add('active');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === registerModal) {
        registerModal.classList.remove('active');
    }
    if (e.target === subjectModal) {
        subjectModal.classList.remove('active');
    }
});

// ========== FORM HANDLING ==========
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simular login
    showNotification('Login realizado com sucesso!', 'success');
    loginModal.classList.remove('active');
    // Aqui você pode adicionar lógica de autenticação real
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simular cadastro
    showNotification('Cadastro realizado com sucesso!', 'success');
    registerModal.classList.remove('active');
    // Aqui você pode adicionar lógica de cadastro real
});

// ========== SUBJECTS FILTER ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const subjectCards = document.querySelectorAll('.subject-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        subjectCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========== SUBJECT MODAL ==========
const subjectBtns = document.querySelectorAll('.btn-subject');
const subjectTitle = document.getElementById('subjectTitle');
const subjectDescription = document.getElementById('subjectDescription');
const subjectModules = document.getElementById('subjectModules');

// Dados das matérias
const subjectsData = {
    matematica: {
        title: 'Matemática Completa',
        description: 'Aprenda matemática do básico ao avançado com nossos professores especializados. Álgebra, geometria, trigonometria e muito mais!',
        modules: [
            { name: 'Módulo 1: Conjuntos Numéricos', lessons: 12, duration: '3h' },
            { name: 'Módulo 2: Álgebra Básica', lessons: 15, duration: '4h' },
            { name: 'Módulo 3: Equações e Inequações', lessons: 18, duration: '5h' },
            { name: 'Módulo 4: Funções', lessons: 20, duration: '6h' },
            { name: 'Módulo 5: Geometria Plana', lessons: 16, duration: '4.5h' },
            { name: 'Módulo 6: Geometria Espacial', lessons: 14, duration: '4h' },
            { name: 'Módulo 7: Trigonometria', lessons: 15, duration: '5h' },
            { name: 'Módulo 8: Análise Combinatória', lessons: 10, duration: '3h' }
        ]
    },
    fisica: {
        title: 'Física Completa',
        description: 'Domine os conceitos fundamentais da física através de videoaulas práticas e experimentos demonstrativos.',
        modules: [
            { name: 'Módulo 1: Cinemática', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 2: Dinâmica', lessons: 15, duration: '4h' },
            { name: 'Módulo 3: Energia e Trabalho', lessons: 10, duration: '3h' },
            { name: 'Módulo 4: Gravitação Universal', lessons: 8, duration: '2.5h' },
            { name: 'Módulo 5: Termodinâmica', lessons: 14, duration: '4h' },
            { name: 'Módulo 6: Eletricidade', lessons: 18, duration: '5h' },
            { name: 'Módulo 7: Magnetismo', lessons: 10, duration: '3h' },
            { name: 'Módulo 8: Óptica', lessons: 8, duration: '2.5h' }
        ]
    },
    quimica: {
        title: 'Química Completa',
        description: 'Explore o mundo da química orgânica, inorgânica e físico-química com aulas dinâmicas e experimentos.',
        modules: [
            { name: 'Módulo 1: Estrutura Atômica', lessons: 10, duration: '3h' },
            { name: 'Módulo 2: Tabela Periódica', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 3: Ligações Químicas', lessons: 14, duration: '4h' },
            { name: 'Módulo 4: Reações Químicas', lessons: 16, duration: '4.5h' },
            { name: 'Módulo 5: Química Orgânica', lessons: 20, duration: '6h' },
            { name: 'Módulo 6: Termoquímica', lessons: 8, duration: '2.5h' },
            { name: 'Módulo 7: Eletroquímica', lessons: 8, duration: '2.5h' }
        ]
    },
    biologia: {
        title: 'Biologia Completa',
        description: 'Aprenda sobre a vida em todas as suas formas, desde células até ecossistemas complexos.',
        modules: [
            { name: 'Módulo 1: Citologia', lessons: 15, duration: '4h' },
            { name: 'Módulo 2: Histologia', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 3: Embriologia', lessons: 10, duration: '3h' },
            { name: 'Módulo 4: Genética', lessons: 18, duration: '5h' },
            { name: 'Módulo 5: Evolução', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 6: Ecologia', lessons: 15, duration: '4h' },
            { name: 'Módulo 7: Fisiologia Humana', lessons: 20, duration: '6h' },
            { name: 'Módulo 8: Botânica', lessons: 8, duration: '2.5h' }
        ]
    },
    historia: {
        title: 'História Completa',
        description: 'Viaje através do tempo e compreenda os eventos que moldaram o mundo moderno.',
        modules: [
            { name: 'Módulo 1: Pré-História', lessons: 8, duration: '2.5h' },
            { name: 'Módulo 2: Idade Antiga', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 3: Idade Média', lessons: 10, duration: '3h' },
            { name: 'Módulo 4: Idade Moderna', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 5: Idade Contemporânea', lessons: 15, duration: '4.5h' },
            { name: 'Módulo 6: História do Brasil', lessons: 18, duration: '5h' }
        ]
    },
    geografia: {
        title: 'Geografia Completa',
        description: 'Entenda o planeta Terra, seus fenômenos naturais e a organização do espaço geográfico.',
        modules: [
            { name: 'Módulo 1: Cartografia', lessons: 10, duration: '3h' },
            { name: 'Módulo 2: Geologia', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 3: Climatologia', lessons: 14, duration: '4h' },
            { name: 'Módulo 4: Hidrografia', lessons: 10, duration: '3h' },
            { name: 'Módulo 5: Geografia Humana', lessons: 16, duration: '4.5h' },
            { name: 'Módulo 6: Geopolítica', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 7: Geografia do Brasil', lessons: 8, duration: '2.5h' }
        ]
    },
    portugues: {
        title: 'Português Completo',
        description: 'Domine a língua portuguesa com gramática, interpretação de textos, literatura e redação.',
        modules: [
            { name: 'Módulo 1: Fonética e Fonologia', lessons: 10, duration: '3h' },
            { name: 'Módulo 2: Morfologia', lessons: 15, duration: '4.5h' },
            { name: 'Módulo 3: Sintaxe', lessons: 18, duration: '5h' },
            { name: 'Módulo 4: Semântica', lessons: 8, duration: '2.5h' },
            { name: 'Módulo 5: Literatura Brasileira', lessons: 20, duration: '6h' },
            { name: 'Módulo 6: Literatura Portuguesa', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 7: Redação', lessons: 17, duration: '5h' }
        ]
    },
    ingles: {
        title: 'Inglês Completo',
        description: 'Aprenda inglês do básico ao avançado com foco em conversação, gramática e vocabulário.',
        modules: [
            { name: 'Módulo 1: Básico - Alfabeto e Pronúncia', lessons: 10, duration: '3h' },
            { name: 'Módulo 2: Básico - Tempos Verbais', lessons: 15, duration: '4h' },
            { name: 'Módulo 3: Intermediário - Conversação', lessons: 18, duration: '5h' },
            { name: 'Módulo 4: Intermediário - Gramática', lessons: 16, duration: '4.5h' },
            { name: 'Módulo 5: Avançado - Business English', lessons: 12, duration: '3.5h' },
            { name: 'Módulo 6: Avançado - Idioms e Phrasal Verbs', lessons: 10, duration: '3h' },
            { name: 'Módulo 7: Preparação para TOEFL', lessons: 9, duration: '2.5h' }
        ]
    }
};

subjectBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.subject-card');
        const subjectId = card.dataset.subject;
        const subject = subjectsData[subjectId];

        if (subject) {
            subjectTitle.textContent = subject.title;
            subjectDescription.textContent = subject.description;
            
            // Build modules list
            subjectModules.innerHTML = subject.modules.map((module, index) => `
                <div class="module-item">
                    <div class="module-header">
                        <i class="fas fa-play-circle"></i>
                        <span>${module.name}</span>
                    </div>
                    <div class="module-info">
                        <small>${module.lessons} aulas • ${module.duration}</small>
                    </div>
                </div>
            `).join('');

            subjectModal.classList.add('active');
        }
    });
});

// ========== WATCH DEMO ==========
const watchDemo = document.getElementById('watchDemo');
watchDemo.addEventListener('click', () => {
    showNotification('Funcionalidade em desenvolvimento!', 'info');
});

// ========== PLAN BUTTONS ==========
const planBtns = document.querySelectorAll('.btn-plan');
planBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        registerModal.classList.add('active');
    });
});

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
    }
    .notification-content i {
        font-size: 1.5rem;
    }
    .module-item {
        padding: 1rem;
        background: var(--light);
        border-radius: 8px;
        margin-bottom: 0.5rem;
        cursor: pointer;
        transition: var(--transition);
    }
    .module-item:hover {
        background: var(--primary);
        color: var(--white);
    }
    .module-item:hover .module-info small {
        color: rgba(255, 255, 255, 0.8);
    }
    .module-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    .module-info small {
        color: var(--gray);
        font-size: 0.85rem;
    }
`;
document.head.appendChild(style);

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.feature-card, .subject-card, .plan-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// ========== PROGRESS SIMULATION ==========
// Simulate some progress for demo purposes
setTimeout(() => {
    const progressBars = document.querySelectorAll('.progress-fill');
    const randomProgress = [45, 60, 30, 70, 0, 0, 0, 0];
    
    progressBars.forEach((bar, index) => {
        if (randomProgress[index]) {
            setTimeout(() => {
                bar.style.width = randomProgress[index] + '%';
            }, index * 100);
        }
    });
}, 1000);

// ========== INITIALIZE ==========
console.log('EstudaFácil - Plataforma de Reforço Escolar');
console.log('Site carregado com sucesso!');