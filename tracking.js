document.addEventListener('DOMContentLoaded', () => {
let searchBtn = document.querySelector('.searchArea button');
let input = document.querySelector('.searchArea input');

searchBtn.addEventListener('click', () => {
    let code = input.value.trim().toUpperCase();
    if (!code) return;

    let orders = JSON.parse(localStorage.getItem("deliveries")) || [];
    let order = orders.find(o => o.id === code);

    let timelineStatus = document.getElementById('timelineStatus');
    let driverCard = document.getElementById('driverCard');

    if (order) {
    timelineStatus.innerHTML = `
        <strong>Order Created:</strong> ${new Date(order.createdAt).toLocaleString()}<br>
        <strong>Picked Up:</strong> ${order.pickedAt ? new Date(order.pickedAt).toLocaleString() : 'Not yet'}<br>
        <strong>Delivered:</strong> ${order.deliveredAt ? new Date(order.deliveredAt).toLocaleString() : 'Not yet'}
    `;

    document.getElementById('driverName').textContent = order.driver?.name || 'N/A';
    document.getElementById('driverPhone').textContent = order.driver?.phone || 'N/A';
    document.getElementById('driverLocation').textContent = order.driver?.currentLocation || 'Unknown';

    driverCard.style.display = 'block';
    } else {
    timelineStatus.textContent = 'No delivery found with that code.';
    driverCard.style.display = 'none';
    }
});
});