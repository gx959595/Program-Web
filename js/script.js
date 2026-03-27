const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(item => revealObserver.observe(item));

const statValues = document.querySelectorAll('.stat-value');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const target = Number(el.dataset.target || 0);
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 30));

    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = count;
      }
    }, 40);

    statObserver.unobserve(el);
  });
}, { threshold: 0.6 });

statValues.forEach(item => statObserver.observe(item));

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.tab;

    tabButtons.forEach(item => item.classList.remove('active'));
    tabContents.forEach(item => item.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById(targetId);
    if (target) target.classList.add('active');
  });
});
