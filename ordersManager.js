function loadOrders(containerSelector, enableDelete = false) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    container.innerHTML = '';
    const orders = JSON.parse(localStorage.getItem("deliveries")) || [];
    orders.forEach(order => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <i class="fa-brands fa-first-order" style="color: #74C0FC;"></i>
            <div class="data">
                <h5>${order.id} - ${order.name}</h5>
                <p>${order.delivery} , ${order.location}</p>
            </div>
            <div class="side">
                <p>${order.status}</p>
                ${
                    enableDelete
                        ? `<button class="delete-btn" data-id="${order.id}">
                            <i class="fa-solid fa-trash" style="color: #e63d56;"></i>
                        </button>`
                        : ''
                }
            </div>
        `;
        container.appendChild(card);
    });
    if (enableDelete) {
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                deleteOrder(btn.dataset.id);
            });
        });
    }
}
function deleteOrder(id) {
    let orders = JSON.parse(localStorage.getItem("deliveries")) || [];
    orders = orders.filter(order => order.id !== id);
    localStorage.setItem("deliveries", JSON.stringify(orders));

    if (document.querySelector('.Orders')) loadOrders('.Orders', true);
    if (document.querySelector('.activeDeliveries')) loadOrders('.activeDeliveries', false);
}
