/* =============================================
   ANIMAL VET — SHARED JAVASCRIPT (all pages)
   ============================================= */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
    initLucide();
    initFloatingPaws();
    initNavbar();
    initHamburger();
    initScrollReveal();
    initStatsCounter();
    initChatbot();
    initAppointmentModal();
    initScrollTopBtn();
    initFAQ();
    initAppointmentForm();
    initContactForm();
    setActiveNav();
});

/* ── Lucide icons init ── */
function initLucide() {
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ── Active nav link ── */
function setActiveNav() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === page || (page === 'index.html' && href === 'index.html') ||
            (page === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ── Floating paws ── */
function initFloatingPaws() {
    const container = document.getElementById('floatingPaws');
    if (!container) return;
    const emojis = ['🐾', '🐾', '🐾', '🦴', '🐾', '❤️'];
    for (let i = 0; i < 10; i++) {
        const p = document.createElement('div');
        p.classList.add('paw-float');
        p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        p.style.cssText = `left:${Math.random() * 100}vw;animation-duration:${Math.random() * 15 + 10}s;animation-delay:${Math.random() * 15}s;font-size:${Math.random() * 18 + 14}px`;
        container.appendChild(p);
    }
}

/* ── Navbar scroll ── */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ── Hamburger ── */
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;
    btn.addEventListener('click', () => { btn.classList.toggle('active'); links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { btn.classList.remove('active'); links.classList.remove('open'); }));
    document.addEventListener('click', e => { if (!links.contains(e.target) && !btn.contains(e.target)) { btn.classList.remove('active'); links.classList.remove('open'); } });
}

/* ── Scroll reveal ── */
function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
}

/* ── Stats counter ── */
function initStatsCounter() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                const target = parseInt(el.getAttribute('data-target'));
                const step = (target / 2000) * 16;
                let current = 0;
                const update = () => { current += step; if (current < target) { el.textContent = Math.floor(current); requestAnimationFrame(update); } else { el.textContent = target; } };
                update();
                obs.unobserve(el);
            });
        }, { threshold: 0.5 });
        obs.observe(el);
    });
}

/* ── FAQ accordion ── */
function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
        const q = item.querySelector('.faq-question');
        const a = item.querySelector('.faq-answer');
        if (!q || !a) return;
        q.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-answer').style.maxHeight = '0'; });
            if (!isOpen) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    });
}

/* ── Chatbot ── */
function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const win = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('chatbotClose');
    const sendBtn = document.getElementById('chatbotSend');
    const input = document.getElementById('chatbotInput');
    const msgs = document.getElementById('chatbotMessages');
    const badge = document.getElementById('chatbotBadge');
    const openHeroBtn = document.getElementById('openChatHero');
    if (!toggle) return;
    let isOpen = false;

    const responses = {
        horario: { kw: ['horario', 'hora', 'abierto', 'cuando', 'atienden'], r: '🕐 <strong>Horario de atención:</strong><br>Lun–Vie: 8:00–20:00<br>Sábado: 9:00–17:00<br>Domingo: 10:00–14:00<br>🚨 <strong>Emergencias: 24/7</strong>' },
        cita: { kw: ['cita', 'reservar', 'agendar', 'turno'], r: '🗓️ Puedes reservar tu cita fácilmente usando el botón <strong>"Reservar Cita"</strong> en el menú, llamando al <strong>(555) 123-4567</strong> o escribiéndonos a <strong>hola@animalvet.com</strong>. ¿Te ayudo con algo más?' },
        emergencia: { kw: ['emergencia', 'urgencia', 'accidente', 'grave'], r: '🚨 <strong>¡Estamos disponibles 24/7!</strong><br>Llama de inmediato al:<br>📞 <strong>(555) 123-4567</strong><br>Nuestro equipo de emergencias te atenderá al instante.' },
        vacunas: { kw: ['vacuna', 'vacunación', 'desparasit', 'antirrábica'], r: '💉 <strong>Esquemas de vacunación:</strong><br>🐶 Perros: Moquillo, Parvovirus, Rabia, Leptospirosis<br>🐱 Gatos: Triple felina, Rabia, Leucemia felina<br>Desde las 6–8 semanas de vida. ¡Agenda tu cita!' },
        precio: { kw: ['precio', 'costo', 'cuánto', 'cobran', 'tarifa'], r: '💰 <strong>Tarifas aproximadas:</strong><br>Consulta general: desde $300<br>Vacunación: desde $150<br>Limpieza dental: desde $800<br>Grooming: desde $250<br>También tenemos planes preventivos con descuentos.' },
    };
    const defaultR = '🐾 ¡Hola! Puedo ayudarte con horarios, citas, emergencias, vacunas y precios. ¿Sobre qué te gustaría saber? 😊';

    function getBotResponse(text) {
        const lower = text.toLowerCase();
        for (const key in responses) { if (responses[key].kw.some(k => lower.includes(k))) return responses[key].r; }
        return defaultR;
    }

    function addMsg(text, isUser) {
        const d = document.createElement('div');
        d.className = 'chat-message ' + (isUser ? 'user-message' : 'bot-message');
        const b = document.createElement('div');
        b.className = 'chat-bubble';
        b.innerHTML = text.replace(/\n/g, '<br>');
        d.appendChild(b);
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
    }

    function addTyping() {
        const d = document.createElement('div');
        d.className = 'chat-message bot-message'; d.id = 'typingInd';
        d.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
        msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
    }

    function removeTyping() { const t = document.getElementById('typingInd'); if (t) t.remove(); }

    function handle() {
        const text = input.value.trim(); if (!text) return;
        addMsg(text, true); input.value = ''; addTyping();
        setTimeout(() => { removeTyping(); addMsg(getBotResponse(text), false); }, 900 + Math.random() * 700);
    }

    function toggleBot() { isOpen = !isOpen; win.classList.toggle('open', isOpen); badge && badge.classList.add('hidden'); if (isOpen) input.focus(); }
    toggle.addEventListener('click', toggleBot);
    closeBtn && closeBtn.addEventListener('click', toggleBot);
    openHeroBtn && openHeroBtn.addEventListener('click', e => { e.preventDefault(); if (!isOpen) toggleBot(); });
    sendBtn && sendBtn.addEventListener('click', handle);
    input && input.addEventListener('keydown', e => { if (e.key === 'Enter') handle(); });

    msgs && msgs.querySelectorAll('.quick-reply-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-reply');
            addMsg(btn.textContent.trim(), true);
            addTyping();
            const r = responses[key] ? responses[key].r : defaultR;
            setTimeout(() => { removeTyping(); addMsg(r, false); }, 900);
            btn.closest('.chat-quick-replies')?.remove();
        });
    });
}

/* ── Appointment modal ── */
function initAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    if (!modal) return;
    const close = document.getElementById('closeModal');
    const open = () => { modal.classList.add('active'); document.body.style.overflow = 'hidden'; };
    const closeM = () => { modal.classList.remove('active'); document.body.style.overflow = ''; };

    document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
    close && close.addEventListener('click', closeM);
    modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });

    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
}

/* ── Appointment form submit ── */
function initAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span>⏳ Procesando...</span>'; btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '<span>✅ ¡Cita confirmada!</span>';
            btn.style.background = 'linear-gradient(135deg,#27AE60,#6FCF97)';
            setTimeout(() => {
                document.getElementById('appointmentModal')?.classList.remove('active');
                document.body.style.overflow = '';
                form.reset(); btn.innerHTML = orig; btn.disabled = false; btn.style.background = '';
                showToast('🐾 ¡Cita reservada con éxito! Te contactaremos pronto.');
            }, 1500);
        }, 1500);
    });
}

/* ── Contact form ── */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const orig = btn.innerHTML;
        btn.innerHTML = '<span>⏳ Enviando...</span>'; btn.disabled = true;
        setTimeout(() => {
            showToast('✅ ¡Mensaje enviado! Te responderemos en menos de 24 horas.'); form.reset();
            btn.innerHTML = orig; btn.disabled = false;
        }, 1400);
    });
}

/* ── Toast ── */
function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#27AE60,#6FCF97);color:white;padding:14px 26px;border-radius:50px;font-family:Poppins,sans-serif;font-weight:600;font-size:14px;box-shadow:0 8px 32px rgba(39,174,96,.4);z-index:9999;white-space:nowrap';
    t.innerHTML = msg; document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .4s'; setTimeout(() => t.remove(), 400); }, 4000);
}

/* ── Scroll to top ── */
function initScrollTopBtn() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
