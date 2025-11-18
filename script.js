document.addEventListener('DOMContentLoaded', function() {
    // Initialize charts
    const hsnCtx = document.getElementById('hsnChart').getContext('2d');
    const categoryCtx = document.getElementById('categoryChart').getContext('2d');
    
    new Chart(hsnCtx, {
        type: 'bar',
        data: {
            labels: ['73239990', '73249000', '73269090', '73269010', '73269030'],
            datasets: [{
                label: 'Total Value (INR)',
                data: [2800000, 1200000, 900000, 600000, 400000],
                backgroundColor: '#3b82f6',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '₹' + context.raw.toLocaleString('en-IN');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + (value / 100000).toFixed(1) + 'L';
                        }
                    }
                }
            }
        }
    });

    new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Steel Household', 'Kitware', 'Containers', 'Others'],
            datasets: [{
                data: [65, 20, 10, 5],
                backgroundColor: [
                    '#3b82f6',
                    '#10b981',
                    '#8b5cf6',
                    '#f59e0b'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.raw + '%';
                        }
                    }
                }
            }
        }
    });

    // Handle mobile menu toggle
    const mobileMenuButton = document.querySelector('[data-collapse-toggle="mobile-menu"]');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });
    }
});