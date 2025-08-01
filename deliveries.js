window.addEventListener('DOMContentLoaded', () => {
    let container = document.querySelector('.activeDeliveries');
    let orders = JSON.parse(localStorage.getItem("deliveries")) || [];
orders.forEach(order => {
let card = document.createElement('div');
card.className = 'card';

    card.innerHTML = `
        <i class="fa-solid fa-truck" style="color: #63E6BE;"></i>
        <div class="data">
        <h5>${order.id} - ${order.name}</h5>
        <p>${order.delivery} , ${order.location}</p>
        </div>
        <div class="side">
        <p>${order.status}</p>
        <button><i class="fa-solid fa-user"></i>${order.driver}</button>
        </div>
        `;

container.appendChild(card);
});
});

