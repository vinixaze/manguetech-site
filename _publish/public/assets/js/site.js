/* ==========================================================================
   MangueTech — comportamento compartilhado do site
   Cabeçalho, rodapé, modal de contato e revelações ao rolar.
   ========================================================================== */
(function () {
  'use strict';

  const MT = (window.MT = window.MT || {});
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const page = document.body.dataset.page || '';
  /* data-root define a profundidade da página em relação à raiz do site:
     "../" nas páginas de primeiro nível e "../../" nos protótipos. */
  const root = document.body.dataset.root || '';
  const url = (path) => `${root}${path}`;
  const asset = (path) => url(`assets/${path}`);

  /* ------------------------------------------------------------------------
     Cabeçalho
     ------------------------------------------------------------------------ */
  function renderHeader() {
    const host = $('[data-site-header]');
    if (!host) return;

    const nav = MT.nav
      .map(
        (item) =>
          `<a class="mt-nav__link ${page === item.id ? 'is-active' : ''}" href="${url(item.href)}">${item.label}</a>`
      )
      .join('');

    const drawer = MT.nav
      .map((item) => `<a href="${url(item.href)}">${item.label}${MT.icon('arrow')}</a>`)
      .join('');

    host.innerHTML = `
      <header class="mt-header" data-header>
        <div class="mt-header__inner">
          <a class="mt-brand" href="${url('home/index.html')}" aria-label="MangueTech — página inicial">
            <span class="mt-brand__logo">
              <img
                src="${asset('img/logo-mark-192.png')}"
                srcset="${asset('img/logo-mark-192.png')} 1x, ${asset('img/logo-mark.png')} 2x"
                alt="Logomarca MangueTech"
                width="48"
                height="48"
                decoding="async"
              />
            </span>
            <span>
              <span class="mt-brand__name">MANGUE<span>TECH</span></span>
              <span class="mt-brand__tag">${MT.site.tagline}</span>
            </span>
          </a>

          <nav class="mt-nav" aria-label="Navegação principal">
            ${nav}
          </nav>

          <div class="mt-header__cta">
            <button type="button" class="mt-btn mt-btn--primary mt-btn--sm" data-contact="cliente">
              Entre em contato
            </button>
          </div>

          <button type="button" class="mt-burger" data-burger aria-label="Abrir menu" aria-expanded="false" aria-controls="site-drawer">
            ${MT.icon('menu')}
          </button>
        </div>

        <div class="mt-drawer" id="site-drawer" data-drawer>
          ${drawer}
          <a href="${url('prototipos/micro-escala-matematica/index.html')}">Ver a amostra${MT.icon('arrowUpRight')}</a>
          <button type="button" class="mt-btn mt-btn--primary" data-contact="cliente">Entre em contato</button>
        </div>
      </header>`;
  }

  /* ------------------------------------------------------------------------
     Rodapé
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const host = $('[data-site-footer]');
    if (!host) return;
    const year = new Date().getFullYear();

    host.innerHTML = `
      <footer class="mt-footer">
        <div class="mt-container">
          <div class="mt-footer__grid">
            <div>
              <div class="mt-footer__brand">
                <img
                  src="${asset('img/logo-mark-192.png')}"
                  srcset="${asset('img/logo-mark-192.png')} 1x, ${asset('img/logo-mark.png')} 2x"
                  alt="Logomarca MangueTech"
                  width="60"
                  height="60"
                  decoding="async"
                />
                <span>
                  <b>MANGUE<span>TECH</span></b>
                  <small>${MT.site.tagline}</small>
                </span>
              </div>
              <p>${MT.site.description}</p>
              <p class="mt-footer__loc">${MT.site.city} • ${MT.site.website}</p>
            </div>

            <div>
              <h4>Navegar</h4>
              <div class="mt-footer__links">
                <a href="${url('home/index.html')}">Home</a>
                <a href="${url('proposta/index.html')}">A proposta</a>
                <a href="${url('prototipos/index.html')}">Protótipos</a>
                <a href="${url('sobre/index.html')}">Sobre</a>
              </div>
            </div>

            <div>
              <h4>Amostra</h4>
              <div class="mt-footer__links">
                <a href="${url('prototipos/micro-escala-matematica/index.html')}">teste piloto de Matemática</a>
                <a href="${url('proposta/index.html#amostra')}">O que a amostra mostra</a>
                <a href="${url('prototipos/index.html#micro-escala')}">Leitura dos dados</a>
              </div>
            </div>

            <div>
              <h4>Relacionamento</h4>
              <div class="mt-footer__links">
                <button type="button" data-contact="cliente">Redes &amp; escolas</button>
                <button type="button" data-contact="parceiro">Parceiros institucionais</button>
                <button type="button" data-contact="investidor">Investidores</button>
                <a href="mailto:${MT.contact.email}">${MT.contact.email}</a>
                <a href="https://wa.me/${MT.contact.whatsapp}" target="_blank" rel="noopener">WhatsApp · ${MT.contact.whatsappDisplay}</a>
              </div>
            </div>
          </div>

          <div class="mt-footer__bottom">
            <span>© ${year} MangueTech. Todos os direitos reservados.</span>
            <span class="mt-mono">Pesquisa aplicada em avaliação • Educação Básica</span>
          </div>
        </div>
      </footer>`;
  }

  /* ------------------------------------------------------------------------
     Modal de contato
     ------------------------------------------------------------------------ */
  const PROFILES = {
    cliente: {
      label: 'Rede / Escola',
      title: 'Entre em contato',
      hint: 'Diagnóstico, formação e uso pedagógico dos dados na sua rede ou escola.',
      placeholder:
        'Ex.: queremos melhorar a leitura de dados de Matemática nos Anos Finais.'
    },
    parceiro: {
      label: 'Parceiro',
      title: 'Parceria institucional',
      hint: 'Parcerias com institutos, redes, escolas e organizações.',
      placeholder:
        'Ex.: queremos explorar uma parceria com nossa rede de escolas.'
    },
    investidor: {
      label: 'Investidor',
      title: 'Conversa com investidores',
      hint: 'Tese, estágio atual e materiais institucionais da MangueTech.',
      placeholder:
        'Ex.: queremos conhecer a tese, o estágio atual e os materiais da MangueTech.'
    }
  };

  const contactInfo = () => MT.contact || {};
  let lastFocused = null;

  function renderModal() {
    if ($('[data-contact-modal]')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="mt-modal" data-contact-modal role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <div class="mt-modal__panel">
          <button type="button" class="mt-modal__close" data-close-contact aria-label="Fechar formulário">
            ${MT.icon('x')}
          </button>
          <div class="mt-eyebrow" style="color:var(--lime)">Contato • MangueTech</div>
          <h3 id="contact-title" data-contact-title>Entre em contato</h3>
          <p class="mt-modal__sub">Escolha o perfil, preencha seus dados e conte o que você busca. Retornamos em até 1 dia útil.</p>

          <div class="mt-profile-tabs" role="group" aria-label="Perfil de contato">
            <button type="button" class="mt-profile-tab is-active" data-profile="cliente" aria-pressed="true">Rede / Escola</button>
            <button type="button" class="mt-profile-tab" data-profile="parceiro" aria-pressed="false">Parceiro</button>
            <button type="button" class="mt-profile-tab" data-profile="investidor" aria-pressed="false">Investidor</button>
          </div>
          <p class="mt-profile-hint" data-profile-hint></p>

          <form class="mt-form" data-contact-form>
            <input type="hidden" name="perfil" data-profile-input value="Rede / Escola" />
            <div class="mt-field">
              <label for="cf-name">Nome completo</label>
              <input id="cf-name" name="name" type="text" required autocomplete="name" placeholder="Ex.: Ana Paula Silva" />
            </div>
            <div class="mt-field-row">
              <div class="mt-field">
                <label for="cf-email">E-mail</label>
                <input id="cf-email" name="email" type="email" required autocomplete="email" placeholder="voce@email.com" />
              </div>
              <div class="mt-field">
                <label for="cf-whatsapp">WhatsApp</label>
                <input id="cf-whatsapp" name="whatsapp" type="tel" required minlength="10" autocomplete="tel" inputmode="tel" placeholder="(81) 99999-9999" />
                <span class="mt-field__hint">Com DDD. Usamos apenas para responder.</span>
              </div>
            </div>
            <div class="mt-field">
              <label for="cf-message">Objetivo principal</label>
              <textarea id="cf-message" name="message" rows="3" required></textarea>
            </div>
            <input type="text" name="_honey" class="mt-honey" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <p class="mt-form-error" data-contact-error role="alert"></p>
            <button type="submit" class="mt-btn mt-btn--primary mt-btn--block">Enviar mensagem</button>
            <p class="mt-form-direct">
              Prefere falar direto?
              <a href="https://wa.me/${MT.contact.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
              <span aria-hidden="true">·</span>
              <a href="mailto:${MT.contact.email}">${MT.contact.email}</a>
            </p>
            <p class="mt-modal__note">${MT.site.response}</p>
          </form>

          <div class="mt-form-success" data-contact-success role="status" aria-live="polite">
            <div class="mt-form-success__icon">${MT.icon('check')}</div>
            <h4>Mensagem enviada</h4>
            <p>Recebemos seus dados. Se quiser adiantar a conversa, fale com a gente pelo WhatsApp.</p>
            <div class="mt-form-success__actions">
              <a class="mt-btn mt-btn--wa mt-btn--sm" data-wa-link href="#" target="_blank" rel="noopener">
                ${MT.icon('whatsapp')} WhatsApp
              </a>
              <a class="mt-btn mt-btn--ghost mt-btn--sm" data-mail-link href="#">
                ${MT.icon('mail')} E-mail
              </a>
            </div>
            <button type="button" class="mt-btn mt-btn--ghost mt-btn--sm" data-close-contact style="margin-top:12px">Voltar ao site</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(wrapper.firstElementChild);
  }

  function clearContactError(modal = $('[data-contact-modal]')) {
    const el = $('[data-contact-error]', modal || document);
    if (!el) return;
    el.textContent = '';
    el.classList.remove('is-visible');
  }

  function showContactError(message, modal = $('[data-contact-modal]')) {
    const el = $('[data-contact-error]', modal || document);
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
  }

  function setProfile(profile) {
    const data = PROFILES[profile] || PROFILES.cliente;
    const modal = $('[data-contact-modal]');
    if (!modal) return;
    $$('[data-profile]', modal).forEach((btn) => {
      const active = btn.dataset.profile === profile;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $('[data-contact-title]', modal).textContent = data.title;
    const hint = $('[data-profile-hint]', modal);
    if (hint) hint.textContent = data.hint;
    const input = $('[data-profile-input]', modal);
    if (input) input.value = data.label;
    const msg = $('#cf-message', modal);
    if (msg) msg.placeholder = data.placeholder;
    clearContactError(modal);
    modal.dataset.profile = profile;
  }

  function openContact(profile = 'cliente') {
    const modal = $('[data-contact-modal]');
    if (!modal) return;
    lastFocused = document.activeElement;
    const form = $('[data-contact-form]', modal);
    const success = $('[data-contact-success]', modal);
    form.reset();
    form.style.display = '';
    success.classList.remove('is-visible');
    const submit = $('button[type="submit"]', form);
    if (submit) {
      submit.disabled = false;
      submit.textContent = 'Enviar mensagem';
    }
    setProfile(profile);
    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    setTimeout(() => $('#cf-name', modal)?.focus(), 60);
  }

  function closeContact() {
    const modal = $('[data-contact-modal]');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function contactPayload(form) {
    const data = new FormData(form);
    return {
      nome: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      whatsapp: String(data.get('whatsapp') || '').trim(),
      objetivo: String(data.get('message') || '').trim(),
      perfil: String(data.get('perfil') || 'Rede / Escola').trim(),
      honey: String(data.get('_honey') || '').trim()
    };
  }

  function buildWhatsAppLink(p) {
    const number = String(contactInfo().whatsapp || '').replace(/\D/g, '');
    const text = [
      'Olá, MangueTech! Vim pelo site.',
      '',
      `Perfil: ${p.perfil}`,
      `Nome: ${p.nome}`,
      `E-mail: ${p.email}`,
      `WhatsApp: ${p.whatsapp}`,
      '',
      `Objetivo: ${p.objetivo}`
    ].join('\n');
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  function buildMailtoLink(p) {
    const subject = `[Site MangueTech] ${p.perfil} — ${p.nome}`;
    const body = [
      `Perfil: ${p.perfil}`,
      `Nome: ${p.nome}`,
      `E-mail: ${p.email}`,
      `WhatsApp: ${p.whatsapp}`,
      '',
      'Objetivo principal:',
      p.objetivo
    ].join('\n');
    return `mailto:${contactInfo().email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function sendContact(p) {
    const endpoint = contactInfo().formEndpoint;
    if (!endpoint) throw new Error('Canal de contato não configurado.');

    const body = {
      _subject: `[Site MangueTech] ${p.perfil} — ${p.nome}`,
      _replyto: p.email,
      _template: 'table',
      _captcha: 'false',
      _honey: p.honey,
      Perfil: p.perfil,
      Nome: p.nome,
      Email: p.email,
      WhatsApp: p.whatsapp,
      Objetivo: p.objetivo
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false || data.success === 'false') {
        const error = new Error(String(data.message || 'Não foi possível enviar a mensagem.'));
        if (/activation/i.test(error.message)) error.code = 'activation';
        throw error;
      }
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }

  function showContactSuccess(p) {
    const modal = $('[data-contact-modal]');
    const form = $('[data-contact-form]', modal);
    const success = $('[data-contact-success]', modal);
    const wa = $('[data-wa-link]', modal);
    const mail = $('[data-mail-link]', modal);
    if (wa) {
      const number = String(contactInfo().whatsapp || '').replace(/\D/g, '');
      wa.href = buildWhatsAppLink(p);
      wa.hidden = number.length < 10;
    }
    if (mail) mail.href = buildMailtoLink(p);
    form.style.display = 'none';
    success.classList.add('is-visible');
  }

  /* ------------------------------------------------------------------------
     Interações globais
     ------------------------------------------------------------------------ */
  function bindGlobal() {
    const header = $('[data-header]');
    const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = $('[data-burger]');
    const drawer = $('[data-drawer]');
    burger?.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    $$('[data-drawer] a').forEach((link) =>
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        burger?.setAttribute('aria-expanded', 'false');
      })
    );

    document.addEventListener('click', (event) => {
      const contact = event.target.closest('[data-contact]');
      if (contact) {
        event.preventDefault();
        openContact(contact.dataset.contact);
      }
      if (event.target.closest('[data-close-contact]')) closeContact();
      const profile = event.target.closest('[data-profile]');
      if (profile) setProfile(profile.dataset.profile);
    });

    const modal = $('[data-contact-modal]');
    modal?.addEventListener('click', (event) => {
      if (event.target === modal) closeContact();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeContact();
    });

    const form = $('[data-contact-form]');
    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const modal = $('[data-contact-modal]');
      clearContactError(modal);

      const payload = contactPayload(form);
      if (payload.honey) return;
      if (payload.whatsapp.replace(/\D/g, '').length < 10) {
        showContactError('Informe o WhatsApp com DDD.', modal);
        $('#cf-whatsapp', form)?.focus();
        return;
      }

      const submit = $('button[type="submit"]', form);
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Enviando…';
      }

      try {
        await sendContact(payload);
        showContactSuccess(payload);
      } catch (error) {
        showContactError(
          error && error.code === 'activation'
            ? 'O formulário está em ativação. Fale direto pelo WhatsApp ou e-mail abaixo.'
            : 'Não foi possível enviar agora. Tente novamente ou fale direto pelo WhatsApp ou e-mail abaixo.',
          modal
        );
        if (submit) {
          submit.disabled = false;
          submit.textContent = 'Enviar mensagem';
        }
      }
    });

    $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  /* ------------------------------------------------------------------------
     Revelação ao rolar
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    items.forEach((el, index) => {
      el.classList.add('reveal');
      if (!el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
      }
    });
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */
  function init() {
    renderHeader();
    renderFooter();
    renderModal();
    bindGlobal();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
