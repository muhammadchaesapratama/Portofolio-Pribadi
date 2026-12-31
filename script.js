const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
    menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
}));

const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark');
    themeBtn.textContent = dark ? 'Mode Terang' : 'Mode Gelap';
});

const tabs = document.querySelectorAll('[data-filter]');
tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-pressed', t === tab));
    document.querySelectorAll('[data-type]').forEach(item => {
        item.hidden = tab.dataset.filter !== 'semua' && item.dataset.type !== tab.dataset.filter;
    });
}));

const form = document.getElementById('form');
const rules = {
    nama: v => v.length >= 3 ? '' : 'Nama minimal 3 huruf',
    email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Isi email yang valid, contoh: nama@gmail.com',
    isi: v => v.length >= 10 ? '' : 'Pesan minimal 10 karakter'
};
let timer;
form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    for (const [id, check] of Object.entries(rules)) {
        const message = check(document.getElementById(id).value.trim());
        document.getElementById(id + 'Err').textContent = message;
        if (message) valid = false;
    }
    const notif = document.getElementById('sukses');
    clearTimeout(timer);
    notif.textContent = valid ? 'Pesan Terkirim!' : '';
    if (valid) {
        form.reset();
        timer = setTimeout(() => notif.textContent = '', 3000);
    }
});