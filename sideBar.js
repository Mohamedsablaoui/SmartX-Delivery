let menuButtons = document.querySelectorAll('.mainMenu button')
menuButtons.forEach(button => {
button.addEventListener('click', () => {
menuButtons.forEach(btn => btn.classList.remove('active'));
button.classList.add('active');
});
});

let toggleBtn = document.querySelector('.toggleSideBar');
let sidebar = document.querySelector('aside');
let orderPgae = document.querySelector('.orderPage');
let mainSection = document.querySelector('.mainSection');
let navbar = document.querySelector('.navBar');

window.addEventListener('DOMContentLoaded', () => {
let isSidebarHidden = localStorage.getItem('sidebarHidden') === 'true';

if (isSidebarHidden) {
    sidebar.classList.add('hidden');
    orderPgae.classList.add('hidden');
    orderPgae.classList.remove('show');
    mainSection.classList.remove('hidden');
    navbar.classList.remove('hidden');
} else {
    sidebar.classList.remove('hidden');
    orderPgae.classList.add('show');
    mainSection.classList.add('hidden');
    navbar.classList.add('hidden');
}
});

toggleBtn.addEventListener('click', () => {
if (sidebar.classList.contains('hidden')) {
    sidebar.classList.remove('hidden');
    orderPgae.classList.add('show');
    orderPgae.classList.remove('hidden');
    mainSection.classList.add('hidden');
    navbar.classList.add('hidden');
    localStorage.setItem('sidebarHidden', 'false');
} else {
    sidebar.classList.add('hidden');
    orderPgae.classList.add('hidden');
    orderPgae.classList.remove('show');
    mainSection.classList.remove('hidden');
    navbar.classList.remove('hidden');
    localStorage.setItem('sidebarHidden', 'true');
}
});
