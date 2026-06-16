(() => {
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('rm_theme');
  if (saved === 'dark') root.setAttribute('data-theme', 'dark');

  themeToggle && themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('rm_theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('rm_theme', 'dark');
    }
  });

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if (mainNav) mainNav.setAttribute('aria-hidden', String(expanded));
  });

  // Contact form (client-side only)
  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = data.get('nome')?.toString().trim();
    const telefone = data.get('telefone')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const mensagem = data.get('mensagem')?.toString().trim();
    if (!nome || !telefone || !email || !mensagem) {
      alert('Por favor preencha todos os campos.');
      return;
    }
    // No backend — provide quick WhatsApp link prefilled
    const text = encodeURIComponent(`Olá, meu nome é ${nome}. Gostaria de um orçamento: ${mensagem} — Tel: ${telefone}`);
    window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
    form.reset();
  });
})();
