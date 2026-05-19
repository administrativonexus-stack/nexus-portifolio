document.addEventListener('DOMContentLoaded', () => {
  const { number, messages } = CONFIG.whatsapp;

  const makeUrl = (msg) =>
    `https://wa.me/${number}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;

  document.querySelectorAll('[data-wa]').forEach((el) => {
    el.href = makeUrl(messages[el.dataset.wa] ?? '');
  });

  document.querySelectorAll('[data-price]').forEach((el) => {
    const keys = el.dataset.price.split('.');
    el.textContent = keys.reduce((obj, key) => obj[key], CONFIG.pricing);
  });
});
