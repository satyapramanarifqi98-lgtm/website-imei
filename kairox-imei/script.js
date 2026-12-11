const SETTINGS = {
  whatsappNumbers: [
    { label: 'Admin 1', number: '6282195593307' },
    { label: 'Admin 2', number: '6281344842767' }
  ],
  prices: [
    { name: 'Unblock Imei 1 Bulan fast (menitan)', detail: 'Pengerjaan 1 bulan fast, dengan pengerjaan cuman beberapa menit', price: '185.000', message: 'Halo KAIROX IMEI, saya ingin membeli paket imei yang 1 bulan (menitan).' },
    { name: 'Unblock Imei 3 slow (1 x 24 jam done)', detail: 'pengerjaan 1 hari, cocok untuk anda yang memiliki dana minimum', price: '225.000', message: 'Halo KAIROX IMEI, saya ingin membeli paket imei yang 3 bulan (1 x 24jam done).' },
    { name: 'Unblock Imei 3 Bulan semi fast (2 - 4 jam done)', detail: 'Pengerjaan 2 - 4 jam, Jika anda bosan dengan jaringan yang hilang lama', price: '250.000', message: 'Halo KAIROX IMEI, saya ingin membeli paket imei yang 3 bulan (2 - 4jam done).' },
    { name: 'Unblock Imei 3 Bulan semi fast (30menit - 1jam done)', detail: 'Pengerjaan 2 - 4 jam, Jika anda bosan dengan jaringan yang hilang lama', price: '275.000', message: 'Halo KAIROX IMEI, saya ingin membeli paket imei yang 3 bulan (30menit - 1jam done).' }
  ]
};

const waUrl = (number, message) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
const priceList = document.querySelector('#price-list');
SETTINGS.prices.forEach((item) => {
  const row = document.createElement('div');
  row.className = 'price-row';
  row.innerHTML = `<div class="price-info"><b>${item.name}</b><small>${item.detail}</small></div><div class="price-right"><span class="price-value">${item.price}</span><a class="price-action" href="${waUrl(SETTINGS.whatsappNumbers[0].number, item.message)}" target="_blank" rel="noopener">Tanya admin ↗</a></div>`;
  priceList.appendChild(row);
});

const contactNumbers = document.querySelector('#contact-numbers');
SETTINGS.whatsappNumbers.forEach((admin) => {
  const link = document.createElement('a');
  link.className = 'wa-link';
  link.href = waUrl(admin.number, 'Halo KAIROX IMEI, saya ingin konsultasi mengenai status IMEI perangkat saya.');
  link.target = '_blank';
  link.rel = 'noopener';
  link.innerHTML = `<span class="wa-symbol">☎</span><span><b>${admin.label}</b><small>+${admin.number}</small></span><span class="wa-arrow">↗</span>`;
  contactNumbers.appendChild(link);
});

// Animasi elemen
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Menu mobile.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();
