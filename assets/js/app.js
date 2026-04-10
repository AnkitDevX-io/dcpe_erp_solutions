// ===== NAVIGATION FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModals();
    initializeCharts();
    initializeEventListeners();
});

// Navigation logic
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = link.getAttribute('data-page');
            
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked
            link.classList.add('active');
            document.getElementById(pageName).classList.add('active');
            
            // Update page title
            document.getElementById('pageTitle').textContent = link.textContent.trim();
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('show');
            }
        });
    });

    // Menu toggle for mobile
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('show');
    });

    // Close sidebar when clicking outside (mobile)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.sidebar') && !e.target.closest('.menu-toggle')) {
                sidebar.classList.remove('show');
            }
        }
    });
}

// ===== MODAL FUNCTIONALITY =====
function initializeModals() {
    const productModal = document.getElementById('productModal');
    const productForm = document.getElementById('productForm');
    const addProductBtn = document.getElementById('addProductBtn');
    const closeBtn = productModal.querySelector('.close');

    // Open modal
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
            productModal.classList.add('show');
        });
    }

    // Close modal
    closeBtn.addEventListener('click', () => {
        productModal.classList.remove('show');
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('show');
        }
    });

    // Form submission
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleProductSubmit(e);
    });
}

function closeModal() {
    document.getElementById('productModal').classList.remove('show');
}

// ===== FORM HANDLING =====
function handleProductSubmit(e) {
    // Get form data
    const formElements = e.target.elements;
    const productData = {
        name: formElements[0].value,
        category: formElements[1].value,
        price: formElements[2].value,
        quantity: formElements[3].value
    };

    // Here you would typically send this data to your backend API
    console.log('Product Added:', productData);
    
    // Show success message
    showNotification('Product added successfully!', 'success');
    
    // Reset form and close modal
    e.target.reset();
    closeModal();
    
    // In a real app, refresh the inventory table
    // refreshInventoryTable();
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== CHART FUNCTIONALITY =====
function initializeCharts() {
    // Check if canvas elements exist
    const salesChart = document.getElementById('salesChart');
    const inventoryChart = document.getElementById('inventoryChart');

    if (salesChart && typeof CanvasRenderingContext2D !== 'undefined') {
        drawSalesChart(salesChart);
    }

    if (inventoryChart && typeof CanvasRenderingContext2D !== 'undefined') {
        drawInventoryChart(inventoryChart);
    }
}

function drawSalesChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Sample data
    const data = [
        { month: 'Jan', sales: 4000 },
        { month: 'Feb', sales: 5500 },
        { month: 'Mar', sales: 4200 },
        { month: 'Apr', sales: 6800 },
        { month: 'May', sales: 7200 },
        { month: 'Jun', sales: 5900 }
    ];

    const maxSales = Math.max(...data.map(d => d.sales));
    const barWidth = width / data.length;
    const padding = 20;

    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Draw bars
    data.forEach((item, index) => {
        const barHeight = (item.sales / maxSales) * (height - padding * 2);
        const x = index * barWidth + barWidth / 4;
        const y = height - padding - barHeight;

        // Bar
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(x, y, barWidth / 2, barHeight);

        // Label
        ctx.fillStyle = '#334155';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.month, x + barWidth / 4, height - 5);
    });

    // Draw axis
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width, height - padding);
    ctx.stroke();
}

function drawInventoryChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 80;

    // Sample data
    const data = [
        { label: 'In Stock', value: 60, color: '#10b981' },
        { label: 'Low Stock', value: 25, color: '#f59e0b' },
        { label: 'Out of Stock', value: 15, color: '#ef4444' }
    ];

    // Clear canvas
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Draw pie chart
    let currentAngle = -Math.PI / 2;
    data.forEach(item => {
        const sliceAngle = (item.value / 100) * 2 * Math.PI;

        // Draw slice
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 30);

        ctx.fillStyle = '#334155';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.value + '%', labelX, labelY);

        currentAngle += sliceAngle;
    });

    // Draw legend
    const legendY = height - 40;
    let legendX = 20;
    data.forEach((item, index) => {
        ctx.fillStyle = item.color;
        ctx.fillRect(legendX, legendY, 10, 10);
        
        ctx.fillStyle = '#334155';
        ctx.font = '11px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(item.label, legendX + 15, legendY + 9);
        
        legendX += 0.4 * width;
    });
}

// ===== EVENT LISTENERS =====
function initializeEventListeners() {
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
                // In a real app, redirect to login page
                // window.location.href = '/login';
            }
        });
    }

    // Table action buttons
    const tableActionButtons = document.querySelectorAll('.btn-icon');
    tableActionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = e.target.textContent.trim();
            if (action === '✏️') {
                showNotification('Edit functionality coming soon!', 'info');
            } else if (action === '🗑️') {
                if (confirm('Are you sure you want to delete this item?')) {
                    e.target.closest('tr').remove();
                    showNotification('Item deleted successfully!', 'success');
                }
            } else if (action === '👁️') {
                showNotification('View details functionality coming soon!', 'info');
            }
        });
    });

    // Action buttons
    const actionButtons = document.querySelectorAll('[id$="Btn"]');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const buttonId = btn.id;
            if (buttonId === 'addProductBtn') {
                // Already handled in modal initialization
            } else if (buttonId === 'newSaleBtn') {
                showNotification('New Sale form coming soon!', 'info');
            } else if (buttonId === 'newPurchaseBtn') {
                showNotification('New Purchase form coming soon!', 'info');
            } else if (buttonId === 'addEmployeeBtn') {
                showNotification('Add Employee form coming soon!', 'info');
            } else if (buttonId === 'newTransactionBtn') {
                showNotification('New Transaction form coming soon!', 'info');
            } else if (buttonId === 'generateReportBtn') {
                showNotification('Report generation coming soon!', 'info');
            }
        });
    });

    // Filter functionality
    const filterInputs = document.querySelectorAll('.filter-input, .filter-select');
    filterInputs.forEach(filter => {
        filter.addEventListener('change', () => {
            performSearch();
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', performSearch);
    }

    // View report buttons
    const reportButtons = document.querySelectorAll('.report-card .btn');
    reportButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Loading report...', 'info');
        });
    });
}

// ===== SEARCH AND FILTER =====
function performSearch() {
    const searchTerm = document.querySelector('.search-input')?.value.toLowerCase() || '';
    const rows = document.querySelectorAll('.data-table tbody tr, .activity-table tbody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// ===== RESPONSIVE HANDLER =====
window.addEventListener('resize', () => {
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth > 768) {
        sidebar.classList.remove('show');
    }
});

// ===== DATA MANAGEMENT (Mock) =====
class ERPDataManager {
    constructor() {
        this.products = [];
        this.sales = [];
        this.purchases = [];
        this.employees = [];
        this.transactions = [];
    }

    addProduct(product) {
        product.id = 'P' + String(this.products.length + 1).padStart(3, '0');
        this.products.push(product);
        return product;
    }

    addSale(sale) {
        sale.id = 'INV-' + String(this.sales.length + 1).padStart(4, '0');
        this.sales.push(sale);
        return sale;
    }

    addPurchase(purchase) {
        purchase.id = 'PO-' + String(this.purchases.length + 1).padStart(3, '0');
        this.purchases.push(purchase);
        return purchase;
    }

    addEmployee(employee) {
        employee.id = 'EMP-' + String(this.employees.length + 1).padStart(3, '0');
        this.employees.push(employee);
        return employee;
    }

    addTransaction(transaction) {
        transaction.id = 'TXN-' + String(this.transactions.length + 1).padStart(4, '0');
        this.transactions.push(transaction);
        return transaction;
    }

    getProducts() {
        return this.products;
    }

    getSales() {
        return this.sales;
    }

    getPurchases() {
        return this.purchases;
    }

    getEmployees() {
        return this.employees;
    }

    getTransactions() {
        return this.transactions;
    }

    deleteItem(type, id) {
        const listMap = {
            'product': this.products,
            'sale': this.sales,
            'purchase': this.purchases,
            'employee': this.employees,
            'transaction': this.transactions
        };

        const list = listMap[type];
        const index = list.findIndex(item => item.id === id);
        if (index > -1) {
            list.splice(index, 1);
            return true;
        }
        return false;
    }
}

// Create global instance
const erpManager = new ERPDataManager();

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.focus();
        }
    }

    // Escape to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        if (modal.classList.contains('show')) {
            closeModal();
        }
    }
});

// ===== CSS ANIMATION KEYFRAMES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== EXPORT FOR USE IN OTHER MODULES =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ERPDataManager,
        showNotification,
        closeModal,
        performSearch
    };
}
