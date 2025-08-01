let ctx = document.querySelector('.chart1');

new Chart(ctx, {
    type: 'line',
    data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thus', 'Fri', 'Sat', 'Sun'],
    datasets: [{
        label: 'Deliveries over the last 7 days',
        data: [42, 48, 38, 65, 75, 85, 63, 100],
        borderWidth: 1  
    }]
    },
    
    options: {
    scales: {
        y: {
    beginAtZero: true
        }
}
    }
});
