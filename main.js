(function () {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');

    if (!toggle || !menu) return;

    function setOpen(open) {
        toggle.classList.toggle('open', open);
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    toggle.addEventListener('click', () => {
        setOpen(toggle.classList.contains('open') ? false : true);
    });

    document.addEventListener('click', (e) => {
        if (!menu.classList.contains('open')) return;
        const withinMenu = menu.contains(e.target) || toggle.contains(e.target);
        if (!withinMenu) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    let mq = window.matchMedia('(min-width: 768px)');
    mq.addEventListener && mq.addEventListener('change', (ev) => {
        if (ev.matches) setOpen(false);
    });
})();


const form = document.querySelector('.form-container');
const toast = document.getElementById('toast');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        showToast("Please fill all fields", true);
        return;
    }

    showToast("Form submitted successfully");

    form.reset();
});

function showToast(msg, isError = false) {
    toast.textContent = msg;
    toast.style.background = isError ? "#d9534f" : "#1280ED";

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}
