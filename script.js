// script.js - comportamento seguro e simples (sem dependências)
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const visible = mainNav.getAttribute('data-visible') === 'true';
      mainNav.setAttribute('data-visible', String(!visible));
      mainNav.style.display = visible ? 'none' : 'flex';
      mainNav.style.flexDirection = 'column';
    });
    // ensure proper state on resize
    window.addEventListener('resize', function () {
      if (window.innerWidth > 640) {
        mainNav.style.display = 'flex';
        mainNav.removeAttribute('data-visible');
      } else {
        mainNav.style.display = 'none';
      }
    });
  }

  // Simple data for video cards (placeholders). Replace with API integration depois.
  const sampleVideos = [
    {
      id: 'yt1',
      title: 'Estratégias rápidas para Reels e Shorts',
      thumb: 'https://via.placeholder.com/640x360?text=Reels',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 'yt2',
      title: 'Como planejar conteúdo semanal',
      thumb: 'https://via.placeholder.com/640x360?text=Planejamento',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: 'yt3',
      title: 'Thumbnails que convertem mais cliques',
      thumb: 'https://via.placeholder.com/640x360?text=Thumbnail',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ];

  const videosGrid = document.getElementById('videosGrid');
  if (videosGrid) {
    videosGrid.innerHTML = '';
    sampleVideos.forEach(v => {
      const card = document.createElement('article');
      card.className = 'video-card';
      card.innerHTML = `
        <a class="video-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
          <img class="video-thumb" src="${escapeHtml(v.thumb)}" alt="${escapeHtml(v.title)}">
        </a>
        <div class="video-body">
          <h4>${escapeHtml(v.title)}</h4>
          <a class="card-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">Assistir</a>
        </div>
      `;
      videosGrid.appendChild(card);
    });
  }

  // Contact form handling (client-side only). No envio real por servidor.
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const resetBtn = document.getElementById('resetBtn');

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      feedback.textContent = '';
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (name.length < 2) {
        feedback.textContent = 'Nome muito curto.';
        return;
      }
      if (!validateEmail(email)) {
        feedback.textContent = 'Email inválido.';
        return;
      }
      if (message.length < 10) {
        feedback.textContent = 'Mensagem muito curta. Escreva pelo menos 10 caracteres.';
        return;
      }

      // Simular envio: abrir o cliente de email como fallback (mailto)
      const subject = encodeURIComponent('Contato via ContentVib - ' + name);
      const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\n${message}`);
      const mailto = `mailto:seu-email@exemplo.com?subject=${subject}&body=${body}`;

      // Tentativa de copiar para clipboard e informar usuário
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${name}\n${email}\n\n${message}`).catch(()=>{/* ignore */});
      }

      feedback.textContent = 'Preparado para enviar. Abrindo cliente de email...';
      window.location.href = mailto;
      form.reset();
    });
  }

  if (resetBtn && form) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      if (feedback) feedback.textContent = '';
    });
  }

  // Utility: email validation
  function validateEmail(email) {
    // simples e segura: não usar regex ultra complexa
    return /\S+@\S+\.\S+/.test(email);
  }

  // Utility: escape a string for HTML insertion
  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&<>"']/g, function (m) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
    });
  }
});
