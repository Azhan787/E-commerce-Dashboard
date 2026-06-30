// ============================================================
//  Qoult Dev Studio — Full Dashboard App.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    // ===================== DATA =====================
    const ordersData = [
        { id: '#ORD-7352', product: 'Nike Air Alpha',    imgClass: 'img-1', customer: 'John Doe',      date: 'Oct 24, 2023', amount: '$129.99', status: 'Completed' },
        { id: '#ORD-7353', product: 'Adidas UltraBoost', imgClass: 'img-2', customer: 'Sarah Smith',   date: 'Oct 24, 2023', amount: '$189.50', status: 'Processing' },
        { id: '#ORD-7354', product: 'Puma Rs-X',         imgClass: 'img-3', customer: 'Michael Brown', date: 'Oct 23, 2023', amount: '$95.00',  status: 'Pending'    },
        { id: '#ORD-7355', product: 'Reebok Classic',    imgClass: 'img-4', customer: 'Emily Davis',   date: 'Oct 23, 2023', amount: '$88.00',  status: 'Cancelled'  },
        { id: '#ORD-7356', product: 'Nike Air Alpha',    imgClass: 'img-1', customer: 'Chris Wilson',  date: 'Oct 22, 2023', amount: '$145.00', status: 'Completed'  },
        { id: '#ORD-7357', product: 'Adidas UltraBoost', imgClass: 'img-2', customer: 'Anna Lee',      date: 'Oct 22, 2023', amount: '$210.00', status: 'Processing' },
        { id: '#ORD-7358', product: 'Puma Rs-X',         imgClass: 'img-3', customer: 'Robert King',   date: 'Oct 21, 2023', amount: '$75.00',  status: 'Pending'    },
        { id: '#ORD-7359', product: 'Reebok Classic',    imgClass: 'img-4', customer: 'Lisa Turner',   date: 'Oct 21, 2023', amount: '$92.00',  status: 'Completed'  },
        { id: '#ORD-7360', product: 'Nike Air Alpha',    imgClass: 'img-1', customer: 'Tom White',     date: 'Oct 20, 2023', amount: '$130.00', status: 'Cancelled'  },
        { id: '#ORD-7361', product: 'Adidas UltraBoost', imgClass: 'img-2', customer: 'Mary Green',    date: 'Oct 20, 2023', amount: '$185.00', status: 'Completed'  },
    ];

    const productsData = [
        { id: 1, name: 'Nike Air Alpha',    category: 'Fashion',     price: 129.99, stock: 45, status: 'In Stock',     imgClass: 'img-1', desc: 'Premium running shoe.' },
        { id: 2, name: 'Adidas UltraBoost', category: 'Fashion',     price: 189.50, stock: 8,  status: 'Low Stock',    imgClass: 'img-2', desc: 'Boost comfort technology.' },
        { id: 3, name: 'Puma Rs-X',         category: 'Fashion',     price: 95.00,  stock: 0,  status: 'Out of Stock', imgClass: 'img-3', desc: 'Chunky retro runner.' },
        { id: 4, name: 'Reebok Classic',    category: 'Fashion',     price: 88.00,  stock: 22, status: 'In Stock',     imgClass: 'img-4', desc: 'Timeless style.' },
        { id: 5, name: 'Sony Headphones',   category: 'Electronics', price: 299.00, stock: 15, status: 'In Stock',     imgClass: 'img-1', desc: 'Noise cancelling ANC.' },
        { id: 6, name: 'iPhone 15 Case',    category: 'Electronics', price: 19.99,  stock: 7,  status: 'Low Stock',    imgClass: 'img-2', desc: 'Protective slim case.' },
        { id: 7, name: 'Desk Lamp LED',     category: 'Home',        price: 45.00,  stock: 30, status: 'In Stock',     imgClass: 'img-3', desc: 'Adjustable brightness.' },
        { id: 8, name: 'Face Serum SPF',    category: 'Beauty',      price: 34.99,  stock: 0,  status: 'Out of Stock', imgClass: 'img-4', desc: 'Anti-aging formula.' },
    ];

    const customersData = [
        { name: 'John Doe',      email: 'john@example.com',    phone: '+1 555 0101', orders: 12, spent: '$1,245.00', status: 'Active',   color: '#3b82f6' },
        { name: 'Sarah Smith',   email: 'sarah@example.com',   phone: '+1 555 0102', orders: 8,  spent: '$987.50',  status: 'Active',   color: '#10b981' },
        { name: 'Michael Brown', email: 'mbrown@example.com',  phone: '+1 555 0103', orders: 3,  spent: '$345.00',  status: 'Inactive', color: '#f59e0b' },
        { name: 'Emily Davis',   email: 'emily@example.com',   phone: '+1 555 0104', orders: 20, spent: '$2,100.00', status: 'Active',  color: '#ef4444' },
        { name: 'Chris Wilson',  email: 'chris@example.com',   phone: '+1 555 0105', orders: 5,  spent: '$560.00',  status: 'Active',   color: '#8b5cf6' },
        { name: 'Anna Lee',      email: 'anna@example.com',    phone: '+1 555 0106', orders: 1,  spent: '$89.99',   status: 'New',      color: '#06b6d4' },
        { name: 'Robert King',   email: 'rking@example.com',   phone: '+1 555 0107', orders: 7,  spent: '$750.00',  status: 'Active',   color: '#f97316' },
        { name: 'Lisa Turner',   email: 'lisa@example.com',    phone: '+1 555 0108', orders: 15, spent: '$1,820.00', status: 'Active',  color: '#ec4899' },
    ];

    let editingProductId = null;
    let ordersCurrentPage = 1;
    const ordersPerPage = 5;

    // ===================== NAVIGATION =====================
    const navLinks = document.querySelectorAll('.nav-link[data-page], [data-page]');
    const pages = document.querySelectorAll('.page');

    function navigateTo(pageId) {
        pages.forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const target = document.getElementById('page-' + pageId);
        if (target) target.classList.add('active');
        const link = document.querySelector(`.nav-link[data-page="${pageId}"]`);
        if (link) link.classList.add('active');
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
            document.getElementById('sidebar-overlay').classList.remove('show');
        }
        // Init page-specific content
        if (pageId === 'products') renderProducts();
        if (pageId === 'orders') renderAllOrders();
        if (pageId === 'customers') renderCustomers();
        if (pageId === 'analytics') initAnalyticsCharts();
        window.scrollTo(0, 0);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) navigateTo(page);
        });
    });

    // ===================== SIDEBAR TOGGLE =====================
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar    = document.getElementById('sidebar');
    const overlay    = document.getElementById('sidebar-overlay');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('show');
    });
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('show');
    });

    // ===================== DROPDOWNS =====================
    const notifBtn      = document.getElementById('notif-btn');
    const notifDropdown = document.getElementById('notif-dropdown');
    const profileBtn    = document.getElementById('user-profile-btn');
    const profileDD     = document.getElementById('profile-dropdown');

    notifBtn.addEventListener('click', e => {
        e.stopPropagation();
        notifDropdown.classList.toggle('show');
        profileDD.classList.remove('show');
    });
    profileBtn.addEventListener('click', e => {
        e.stopPropagation();
        profileDD.classList.toggle('show');
        notifDropdown.classList.remove('show');
    });
    document.addEventListener('click', () => {
        notifDropdown.classList.remove('show');
        profileDD.classList.remove('show');
    });
    notifDropdown.addEventListener('click', e => e.stopPropagation());
    profileDD.addEventListener('click', e => e.stopPropagation());

    // Mark all read
    document.getElementById('mark-read-btn').addEventListener('click', () => {
        document.querySelectorAll('.notif-item.unread').forEach(i => i.classList.remove('unread'));
        document.getElementById('notif-badge').style.display = 'none';
        showToast('All notifications marked as read', 'success');
    });

    // ===================== GLOBAL SEARCH =====================
    const searchInput   = document.getElementById('global-search');
    const searchResults = document.getElementById('search-results');
    const searchData = [
        { label: 'Dashboard',  icon: 'ri-dashboard-line',      page: 'dashboard' },
        { label: 'Products',   icon: 'ri-shopping-bag-3-line', page: 'products'  },
        { label: 'Orders',     icon: 'ri-file-list-3-line',    page: 'orders'    },
        { label: 'Customers',  icon: 'ri-user-3-line',         page: 'customers' },
        { label: 'Analytics',  icon: 'ri-bar-chart-box-line',  page: 'analytics' },
        { label: 'Settings',   icon: 'ri-settings-4-line',     page: 'settings'  },
        ...ordersData.map(o => ({ label: o.id + ' — ' + o.customer, icon: 'ri-shopping-cart-2-line', page: 'orders' })),
        ...productsData.map(p => ({ label: p.name + ' — ' + p.category, icon: 'ri-stack-line', page: 'products' })),
    ];

    searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase().trim();
        if (!q) { searchResults.classList.remove('show'); return; }
        const filtered = searchData.filter(d => d.label.toLowerCase().includes(q)).slice(0, 6);
        if (!filtered.length) {
            searchResults.innerHTML = '<div class="search-result-item"><i class="ri-search-line"></i>No results found</div>';
        } else {
            searchResults.innerHTML = filtered.map(d =>
                `<div class="search-result-item" data-page="${d.page}"><i class="${d.icon}"></i>${d.label}</div>`
            ).join('');
            searchResults.querySelectorAll('.search-result-item[data-page]').forEach(el => {
                el.addEventListener('click', () => {
                    navigateTo(el.dataset.page);
                    searchResults.classList.remove('show');
                    searchInput.value = '';
                });
            });
        }
        searchResults.classList.add('show');
    });
    document.addEventListener('click', e => {
        if (!e.target.closest('.search-bar')) searchResults.classList.remove('show');
    });

    // ===================== CHART.JS DEFAULTS =====================
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = '#334155';
    Chart.defaults.font.family = "'Outfit', sans-serif";

    // ===================== REVENUE CHART =====================
    const revenueChartData = {
        weekly:  { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],  data: [12000,19000,9000,15000,12000,18000,45000] },
        monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], data: [32000,28000,40000,35000,50000,46000,52000,48000,60000,55000,70000,65000] },
        yearly:  { labels: ['2019','2020','2021','2022','2023'],         data: [280000,310000,420000,510000,620000] },
    };
    let revenueChart = null;
    const ctxRevenue = document.getElementById('revenueChart');
    if (ctxRevenue) {
        revenueChart = new Chart(ctxRevenue, {
            type: 'line',
            data: {
                labels: revenueChartData.weekly.labels,
                datasets: [{
                    label: 'Revenue',
                    data: revenueChartData.weekly.data,
                    borderColor: '#3b82f6',
                    backgroundColor: ctx => {
                        const g = ctx.chart.ctx.createLinearGradient(0,0,0,300);
                        g.addColorStop(0,'rgba(59,130,246,0.4)');
                        g.addColorStop(1,'rgba(59,130,246,0)');
                        return g;
                    },
                    fill: true, tension: 0.4,
                    pointBackgroundColor: '#3b82f6', pointBorderColor: '#fff',
                    pointBorderWidth: 2, pointRadius: 5, pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { mode: 'index', intersect: false, backgroundColor: '#1e293b', titleColor: '#f8fafc', bodyColor: '#94a3b8', borderColor: '#334155', borderWidth: 1,
                        callbacks: { label: ctx => ' $' + ctx.parsed.y.toLocaleString() }
                    }
                },
                scales: {
                    x: { grid: { display: false } },
                    y: { beginAtZero: true, grid: { borderDash: [5,5] }, ticks: { callback: v => '$' + (v>=1000 ? v/1000+'k' : v) } }
                }
            }
        });
    }
    document.getElementById('revenue-period')?.addEventListener('change', function () {
        const d = revenueChartData[this.value];
        if (revenueChart) {
            revenueChart.data.labels = d.labels;
            revenueChart.data.datasets[0].data = d.data;
            revenueChart.update();
        }
    });

    // ===================== CATEGORY CHART =====================
    const ctxCategory = document.getElementById('categoryChart');
    if (ctxCategory) {
        new Chart(ctxCategory, {
            type: 'doughnut',
            data: {
                labels: ['Electronics','Fashion','Home','Beauty'],
                datasets: [{ data: [35,25,20,20], backgroundColor: ['#3b82f6','#10b981','#f59e0b','#ef4444'], borderWidth: 0, hoverOffset: 6 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 18, font: { size: 12 } } } }
            }
        });
    }

    // ===================== ANALYTICS CHARTS =====================
    let analyticsInited = false;
    function initAnalyticsCharts() {
        if (analyticsInited) return;
        analyticsInited = true;

        const ctxSales = document.getElementById('salesTrendChart');
        if (ctxSales) {
            new Chart(ctxSales, {
                type: 'bar',
                data: {
                    labels: ['Week 1','Week 2','Week 3','Week 4','Week 5','Week 6'],
                    datasets: [
                        { label: 'Revenue', data: [12000,18000,15000,22000,19000,27000], backgroundColor: 'rgba(59,130,246,0.7)', borderRadius: 6 },
                        { label: 'Orders', data: [85,120,95,150,130,175], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 6, yAxisID: 'y1' }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'top' } },
                    scales: {
                        x: { grid: { display: false } },
                        y: { beginAtZero: true, ticks: { callback: v => '$' + v/1000 + 'k' } },
                        y1: { position: 'right', beginAtZero: true, grid: { display: false } }
                    }
                }
            });
        }

        const ctxTraffic = document.getElementById('trafficChart');
        if (ctxTraffic) {
            new Chart(ctxTraffic, {
                type: 'doughnut',
                data: {
                    labels: ['Organic','Direct','Social','Email','Referral'],
                    datasets: [{ data: [40,25,18,12,5], backgroundColor: ['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6'], borderWidth: 0 }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false, cutout: '65%',
                    plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 11 } } } }
                }
            });
        }

        const ctxTop = document.getElementById('topProductsChart');
        if (ctxTop) {
            new Chart(ctxTop, {
                type: 'bar',
                data: {
                    labels: ['Nike Air Alpha','Adidas UltraBoost','Sony Headphones','Puma Rs-X','Reebok Classic'],
                    datasets: [{ label: 'Units Sold', data: [320, 280, 210, 185, 160], backgroundColor: ['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6'], borderRadius: 6 }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { x: { grid: { borderDash: [4,4] } }, y: { grid: { display: false } } }
                }
            });
        }
    }

    // ===================== RENDER RECENT ORDERS (Dashboard) =====================
    function renderRecentOrders() {
        const tbody = document.getElementById('recent-orders-body');
        if (!tbody) return;
        tbody.innerHTML = ordersData.slice(0,4).map(o => orderRow(o)).join('');
        attachOrderActions(tbody);
    }

    function orderRow(o) {
        const statusClass = o.status.toLowerCase();
        return `<tr>
            <td>${o.id}</td>
            <td><div class="product-cell"><div class="product-img ${o.imgClass}"></div><span>${o.product}</span></div></td>
            <td>${o.customer}</td>
            <td>${o.date}</td>
            <td>${o.amount}</td>
            <td><span class="status ${statusClass}">${o.status}</span></td>
            <td><button class="action-btn order-detail-btn" data-id="${o.id}"><i class="ri-more-2-fill"></i></button></td>
        </tr>`;
    }

    renderRecentOrders();

    // ===================== RENDER ALL ORDERS =====================
    function renderAllOrders(filter = '', statusFilter = '') {
        const tbody = document.getElementById('all-orders-body');
        if (!tbody) return;
        let data = ordersData.filter(o => {
            const matchText = o.id.toLowerCase().includes(filter.toLowerCase()) || o.customer.toLowerCase().includes(filter.toLowerCase()) || o.product.toLowerCase().includes(filter.toLowerCase());
            const matchStatus = !statusFilter || o.status === statusFilter;
            return matchText && matchStatus;
        });
        const totalPages = Math.ceil(data.length / ordersPerPage);
        const start = (ordersCurrentPage - 1) * ordersPerPage;
        const paginated = data.slice(start, start + ordersPerPage);

        if (!paginated.length) {
            tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="ri-file-list-3-line"></i><p>No orders found</p></div></td></tr>`;
        } else {
            tbody.innerHTML = paginated.map(o => orderRow(o)).join('');
            attachOrderActions(tbody);
        }
        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        const container = document.getElementById('orders-pagination');
        if (!container) return;
        container.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.className = 'page-btn' + (i === ordersCurrentPage ? ' active' : '');
            btn.textContent = i;
            btn.addEventListener('click', () => { ordersCurrentPage = i; renderAllOrders(document.getElementById('order-search')?.value, document.getElementById('order-status-filter')?.value); });
            container.appendChild(btn);
        }
    }

    document.getElementById('order-search')?.addEventListener('input', function () {
        ordersCurrentPage = 1;
        renderAllOrders(this.value, document.getElementById('order-status-filter')?.value);
    });
    document.getElementById('order-status-filter')?.addEventListener('change', function () {
        ordersCurrentPage = 1;
        renderAllOrders(document.getElementById('order-search')?.value, this.value);
    });

    // ===================== ORDER DETAIL MODAL =====================
    function attachOrderActions(container) {
        container.querySelectorAll('.order-detail-btn').forEach(btn => {
            btn.addEventListener('click', () => openOrderModal(btn.dataset.id));
        });
    }

    function openOrderModal(orderId) {
        const order = ordersData.find(o => o.id === orderId);
        if (!order) return;
        document.getElementById('order-modal-title').textContent = 'Order ' + order.id;
        document.getElementById('order-modal-body').innerHTML = `
            <div class="order-detail-grid">
                <div class="order-detail-item"><label>Order ID</label><p>${order.id}</p></div>
                <div class="order-detail-item"><label>Date</label><p>${order.date}</p></div>
                <div class="order-detail-item"><label>Customer</label><p>${order.customer}</p></div>
                <div class="order-detail-item"><label>Amount</label><p>${order.amount}</p></div>
                <div class="order-detail-item"><label>Product</label><p>${order.product}</p></div>
                <div class="order-detail-item"><label>Current Status</label><p><span class="status ${order.status.toLowerCase()}">${order.status}</span></p></div>
                <div class="order-detail-item full" style="grid-column:1/-1">
                    <label>Update Status</label>
                    <select class="order-status-select" id="modal-status-select">
                        <option ${order.status==='Pending'?'selected':''}>Pending</option>
                        <option ${order.status==='Processing'?'selected':''}>Processing</option>
                        <option ${order.status==='Completed'?'selected':''}>Completed</option>
                        <option ${order.status==='Cancelled'?'selected':''}>Cancelled</option>
                    </select>
                </div>
            </div>`;
        document.getElementById('update-order-status-btn').onclick = () => {
            const newStatus = document.getElementById('modal-status-select').value;
            const idx = ordersData.findIndex(o => o.id === orderId);
            if (idx !== -1) ordersData[idx].status = newStatus;
            renderRecentOrders();
            if (document.getElementById('page-orders').classList.contains('active')) renderAllOrders();
            closeModal('order-modal');
            showToast(`Order ${orderId} updated to "${newStatus}"`, 'success');
        };
        openModal('order-modal');
    }

    // ===================== EXPORT CSV =====================
    document.getElementById('export-orders-btn')?.addEventListener('click', () => {
        const headers = ['Order ID','Product','Customer','Date','Amount','Status'];
        const rows = ordersData.map(o => [o.id, o.product, o.customer, o.date, o.amount, o.status]);
        const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'orders.csv'; a.click();
        showToast('Orders exported as CSV', 'success');
    });

    // ===================== DOWNLOAD REPORT =====================
    document.getElementById('download-report-btn')?.addEventListener('click', () => {
        showToast('Generating report...', 'info');
        setTimeout(() => showToast('Report downloaded!', 'success'), 1500);
    });

    // ===================== RENDER PRODUCTS =====================
    function renderProducts(nameFilter = '', catFilter = '', statusFilter = '') {
        const grid = document.getElementById('products-grid');
        if (!grid) return;
        const filtered = productsData.filter(p => {
            const nm = p.name.toLowerCase().includes(nameFilter.toLowerCase()) || p.desc.toLowerCase().includes(nameFilter.toLowerCase());
            const cat = !catFilter || p.category === catFilter;
            const st  = !statusFilter || p.status === statusFilter;
            return nm && cat && st;
        });
        if (!filtered.length) {
            grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><i class="ri-shopping-bag-3-line"></i><p>No products found</p></div>`;
            return;
        }
        grid.innerHTML = filtered.map(p => {
            const badgeColor = p.status === 'In Stock' ? 'var(--success-color)' : p.status === 'Low Stock' ? 'var(--warning-color)' : 'var(--danger-color)';
            const badgeBg    = p.status === 'In Stock' ? 'rgba(16,185,129,0.15)' : p.status === 'Low Stock' ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)';
            return `<div class="product-card" data-id="${p.id}">
                <div class="product-card-img ${p.imgClass}">
                    <span class="product-card-badge" style="background:${badgeBg};color:${badgeColor}">${p.status}</span>
                </div>
                <div class="product-card-body">
                    <h4>${p.name}</h4>
                    <p class="category">${p.category} &bull; ${p.stock} in stock</p>
                    <div class="product-card-footer">
                        <span class="product-price">$${p.price.toFixed(2)}</span>
                        <span class="product-stock">${p.desc.slice(0,20)}...</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-secondary edit-product-btn" data-id="${p.id}" style="font-size:12px;padding:7px"><i class="ri-edit-line"></i> Edit</button>
                        <button class="btn-danger delete-product-btn" data-id="${p.id}" style="font-size:12px;padding:7px"><i class="ri-delete-bin-line"></i></button>
                    </div>
                </div>
            </div>`;
        }).join('');

        grid.querySelectorAll('.edit-product-btn').forEach(btn => btn.addEventListener('click', () => openProductModal(parseInt(btn.dataset.id))));
        grid.querySelectorAll('.delete-product-btn').forEach(btn => btn.addEventListener('click', () => {
            confirmAction('Delete Product', 'Are you sure you want to delete this product? This cannot be undone.', () => {
                const idx = productsData.findIndex(p => p.id === parseInt(btn.dataset.id));
                if (idx !== -1) productsData.splice(idx, 1);
                renderProducts(document.getElementById('product-search')?.value, document.getElementById('product-category-filter')?.value, document.getElementById('product-status-filter')?.value);
                showToast('Product deleted', 'success');
            });
        }));
    }

    document.getElementById('product-search')?.addEventListener('input', function () { renderProducts(this.value, document.getElementById('product-category-filter').value, document.getElementById('product-status-filter').value); });
    document.getElementById('product-category-filter')?.addEventListener('change', function () { renderProducts(document.getElementById('product-search').value, this.value, document.getElementById('product-status-filter').value); });
    document.getElementById('product-status-filter')?.addEventListener('change', function () { renderProducts(document.getElementById('product-search').value, document.getElementById('product-category-filter').value, this.value); });

    // Add Product button
    document.getElementById('add-product-btn')?.addEventListener('click', () => openProductModal(null));

    function openProductModal(id) {
        editingProductId = id;
        const prod = id ? productsData.find(p => p.id === id) : null;
        document.getElementById('product-modal-title').textContent = prod ? 'Edit Product' : 'Add New Product';
        document.getElementById('prod-name').value    = prod ? prod.name : '';
        document.getElementById('prod-category').value= prod ? prod.category : 'Electronics';
        document.getElementById('prod-price').value   = prod ? prod.price : '';
        document.getElementById('prod-stock').value   = prod ? prod.stock : '';
        document.getElementById('prod-status').value  = prod ? prod.status : 'In Stock';
        document.getElementById('prod-desc').value    = prod ? prod.desc : '';
        openModal('product-modal');
    }

    document.getElementById('save-product-btn')?.addEventListener('click', () => {
        const name  = document.getElementById('prod-name').value.trim();
        const price = parseFloat(document.getElementById('prod-price').value);
        const stock = parseInt(document.getElementById('prod-stock').value);
        if (!name || isNaN(price) || isNaN(stock)) { showToast('Please fill all required fields', 'error'); return; }
        if (editingProductId) {
            const p = productsData.find(p => p.id === editingProductId);
            if (p) { p.name = name; p.category = document.getElementById('prod-category').value; p.price = price; p.stock = stock; p.status = document.getElementById('prod-status').value; p.desc = document.getElementById('prod-desc').value; }
            showToast('Product updated!', 'success');
        } else {
            productsData.push({ id: Date.now(), name, category: document.getElementById('prod-category').value, price, stock, status: document.getElementById('prod-status').value, imgClass: 'img-1', desc: document.getElementById('prod-desc').value });
            showToast('Product added!', 'success');
        }
        closeModal('product-modal');
        renderProducts(document.getElementById('product-search')?.value, document.getElementById('product-category-filter')?.value, document.getElementById('product-status-filter')?.value);
    });

    // ===================== RENDER CUSTOMERS =====================
    function renderCustomers(filter = '') {
        const tbody = document.getElementById('customers-body');
        if (!tbody) return;
        const filtered = customersData.filter(c =>
            c.name.toLowerCase().includes(filter.toLowerCase()) ||
            c.email.toLowerCase().includes(filter.toLowerCase())
        );
        if (!filtered.length) {
            tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="ri-user-3-line"></i><p>No customers found</p></div></td></tr>`;
            return;
        }
        tbody.innerHTML = filtered.map(c => {
            const initials = c.name.split(' ').map(n => n[0]).join('');
            const stClass = c.status === 'Active' ? 'completed' : c.status === 'New' ? 'processing' : 'cancelled';
            return `<tr>
                <td><div class="customer-cell"><div class="customer-avatar" style="background:${c.color}">${initials}</div><div><strong>${c.name}</strong></div></div></td>
                <td>${c.email}</td>
                <td>${c.phone}</td>
                <td>${c.orders}</td>
                <td>${c.spent}</td>
                <td><span class="status ${stClass}">${c.status}</span></td>
                <td><button class="action-btn"><i class="ri-more-2-fill"></i></button></td>
            </tr>`;
        }).join('');
    }

    document.getElementById('customer-search')?.addEventListener('input', function () { renderCustomers(this.value); });

    // ===================== SETTINGS =====================
    // Tabs
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab-' + tab.dataset.tab)?.classList.add('active');
        });
    });

    // Save settings
    document.getElementById('save-settings-btn')?.addEventListener('click', () => showToast('Settings saved successfully!', 'success'));

    // Theme toggle
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (btn.dataset.theme === 'light') {
                document.body.classList.add('light-theme');
            } else {
                document.body.classList.remove('light-theme');
            }
            showToast(`${btn.dataset.theme.charAt(0).toUpperCase() + btn.dataset.theme.slice(1)} theme applied`, 'info');
        });
    });

    // Accent color picker
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.documentElement.style.setProperty('--accent-color', btn.dataset.color);
            const hsl = hexToHoverColor(btn.dataset.color);
            document.documentElement.style.setProperty('--accent-hover', hsl);
            showToast('Accent color updated!', 'info');
        });
    });

    function hexToHoverColor(hex) {
        const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
        return `rgb(${Math.max(0,r-20)},${Math.max(0,g-20)},${Math.max(0,b-20)})`;
    }

    // Sidebar width
    document.getElementById('sidebar-width-range')?.addEventListener('input', function () {
        document.getElementById('sidebar-width-val').textContent = this.value + 'px';
        document.documentElement.style.setProperty('--sidebar-width', this.value + 'px');
    });

    // Password strength
    document.getElementById('new-password')?.addEventListener('input', function () {
        const val = this.value;
        const strengthDiv = document.getElementById('password-strength');
        const fill = document.getElementById('strength-fill');
        const label = document.getElementById('strength-label');
        if (!val) { strengthDiv.style.display = 'none'; return; }
        strengthDiv.style.display = 'block';
        let score = 0;
        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;
        const levels = [{ label: 'Weak', color: '#ef4444', w: '25%' }, { label: 'Fair', color: '#f59e0b', w: '50%' }, { label: 'Good', color: '#3b82f6', w: '75%' }, { label: 'Strong', color: '#10b981', w: '100%' }];
        const l = levels[Math.max(0, score - 1)];
        label.textContent = l.label; label.style.color = l.color;
        fill.style.width = l.w; fill.style.background = l.color;
    });

    // ===================== MODAL SYSTEM =====================
    function openModal(id) { document.getElementById(id)?.classList.add('show'); }
    function closeModal(id) { document.getElementById(id)?.classList.remove('show'); }

    document.querySelectorAll('.modal-close, [data-modal]').forEach(el => {
        el.addEventListener('click', () => {
            const id = el.dataset.modal;
            if (id) closeModal(id);
        });
    });
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', e => {
            if (e.target === overlay) closeModal(overlay.id);
        });
    });

    // ===================== CONFIRM MODAL =====================
    let confirmCallback = null;
    function confirmAction(title, message, onConfirm) {
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        confirmCallback = onConfirm;
        openModal('confirm-modal');
    }
    document.getElementById('confirm-yes-btn')?.addEventListener('click', () => {
        if (confirmCallback) confirmCallback();
        confirmCallback = null;
        closeModal('confirm-modal');
    });

    // ===================== TOAST =====================
    function showToast(message, type = 'info', duration = 3500) {
        const icons = { success: 'ri-checkbox-circle-line', error: 'ri-error-warning-line', info: 'ri-information-line', warning: 'ri-alert-line' };
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="${icons[type] || icons.info}"></i><span>${message}</span><button class="toast-close"><i class="ri-close-line"></i></button>`;
        toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
        container.appendChild(toast);
        setTimeout(() => removeToast(toast), duration);
    }
    function removeToast(el) {
        el.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => el.remove(), 300);
    }

    // ===================== LOGOUT =====================
    function handleLogout(e) {
        e.preventDefault();
        confirmAction('Logout', 'Are you sure you want to logout?', () => {
            showToast('Logged out successfully', 'info');
            setTimeout(() => { document.body.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:'Outfit',sans-serif;background:#0f172a;color:#94a3b8;font-size:20px"><div style="text-align:center"><i class="ri-store-3-fill" style="font-size:48px;color:#3b82f6;display:block;margin-bottom:16px"></i>You have been logged out.<br><a href="index.html" style="color:#3b82f6;margin-top:12px;display:inline-block">Login again</a></div></div>`; }, 1200);
        });
    }
    document.getElementById('logout-btn')?.addEventListener('click', handleLogout);
    document.getElementById('logout-profile')?.addEventListener('click', handleLogout);

    // ===================== VIEW ALL ORDERS LINK =====================
    document.querySelectorAll('[data-page]').forEach(el => {
        if (el.classList.contains('view-all')) {
            el.addEventListener('click', e => { e.preventDefault(); navigateTo('orders'); });
        }
    });

    // ===================== PROFILE DROPDOWN LINKS =====================
    document.querySelectorAll('.profile-dropdown a[data-page]').forEach(a => {
        a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.dataset.page); profileDD.classList.remove('show'); });
    });

    // ===================== INIT =====================
    showToast('Welcome back, Admin! 👋', 'success', 3000);
});