(() => {
  const config = window.SITE_CONFIG || {};
  const localized = (ko, en) => document.documentElement.lang === 'en' ? en : ko;
  const company = config.companyName || '미로누';
  const email = (config.contactEmail || '').trim();
  const validEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email);
  document.querySelectorAll('[data-company]').forEach(el => { el.textContent = company; });
  document.title = `${company} | 보안 컨설팅 & 소프트웨어`;
  document.querySelector('#year').textContent = new Date().getFullYear();
  const status = document.querySelector('#email-status');
  const emailLink = document.querySelector('[data-email-link]');
  if (emailLink && validEmail) {
    emailLink.hidden = false;
    document.querySelector('[data-email]').textContent = email;
    emailLink.href = `mailto:${email}`;
    status.textContent = '메일 앱이 열리지 않으면 위 이메일 주소로 직접 보내주세요.';
  }
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); nav.querySelectorAll('details').forEach(menu => { menu.open = false; }); }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { nav.querySelectorAll('details').forEach(menu => { if (!menu.contains(event.target)) menu.open = false; }); });
  nav.addEventListener('keydown', event => { if (event.key === 'Escape') { const menu = nav.querySelector('details[open]'); if (menu) { menu.open = false; menu.querySelector('summary').focus(); } } });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });
  const inquiryType = document.querySelector('#inquiry-type');
  if (inquiryType && new URLSearchParams(location.search).get('topic') === 'software') inquiryType.value = '소프트웨어 도입 문의';
  document.querySelector('#contact-form')?.addEventListener('submit', event => {
    event.preventDefault();
    if (!validEmail) { status.textContent = localized('현재 문의 이메일을 이용할 수 없습니다.', 'The contact email is currently unavailable.'); status.scrollIntoView({ block: 'center' }); return; }
    const topic = document.querySelector('#inquiry-type').value;
    const message = document.querySelector('#inquiry-message').value.trim();
    if (!message) { document.querySelector('#inquiry-message').focus(); return; }
    const displayCompany = localized(company, config.companyNameEn || company);
    const topicText = document.querySelector('#inquiry-type').selectedOptions[0].textContent;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`[${displayCompany}] ${topicText}`)}&body=${encodeURIComponent(message)}`;
    status.textContent = localized('메일 앱에서 내용을 확인하고 직접 전송해 주세요. 앱이 열리지 않으면 위 주소로 직접 보내주세요.', 'Review and send your message in your mail app. If it does not open, email the address above directly.');
  });
})();

document.querySelectorAll('.mnSteps button').forEach(button => {
  button.addEventListener('click', () => {
    button.closest('.mnSteps').querySelectorAll('button').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    });
  });
});
