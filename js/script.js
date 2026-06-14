const header = document.querySelector('.header');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const contactForm = document.querySelector('[data-contact-form]');

if (nav && navToggle) {
  const closeMenu = () => {
    nav.classList.remove('nav--open');
    header?.classList.remove('header--menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
  };

  const openMenu = () => {
    nav.classList.add('nav--open');
    header?.classList.add('header--menu-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Закрыть меню');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('nav--open');

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

if (contactForm) {
  const status = contactForm.querySelector('[data-form-status]');
  const result = contactForm.querySelector('[data-form-result]');
  const summary = contactForm.querySelector('[data-form-summary]');
  const copyButton = contactForm.querySelector('[data-copy-request]');
  const telegramLink = contactForm.querySelector('[data-telegram-link]');
  const telegramUrl = contactForm.dataset.telegramUrl || 'https://t.me/icdxxx';
  let preparedMessage = '';

  if (telegramLink) {
    telegramLink.href = telegramUrl;
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const destination = contactForm.elements.destination;
    const destinationLabel = destination.selectedOptions[0]?.textContent || 'Не выбрано';
    const message = String(formData.get('message') || '').trim() || 'Без комментария';

    preparedMessage = [
      'Заявка NATUREX',
      `Имя: ${formData.get('name')}`,
      `Телефон: ${formData.get('phone')}`,
      `Направление: ${destinationLabel}`,
      `Комментарий: ${message}`,
    ].join('\n');

    if (summary) {
      summary.textContent = preparedMessage;
    }

    if (status) {
      status.textContent = 'Заявка подготовлена. Скопируйте текст и отправьте его в Telegram.';
    }

    if (result) {
      result.hidden = false;
    }
  });

  copyButton?.addEventListener('click', async () => {
    if (!preparedMessage) {
      return;
    }

    try {
      await navigator.clipboard.writeText(preparedMessage);

      if (status) {
        status.textContent = 'Текст заявки скопирован. Теперь откройте Telegram.';
      }
    } catch {
      if (status) {
        status.textContent = 'Скопируйте текст заявки вручную и отправьте его в Telegram.';
      }
    }
  });
}
