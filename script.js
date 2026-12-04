// 24 xil taomdan iborat boyitilgan menyu
const defaultMenu = [
    // 🇺🇿 MILLIY TAOMLAR
    { id: 101, name: "Toshkent To'y Oshi", category: "Milliy taomlar", price: 38000, desc: "Devzira guruch, qo'y go'shti, no'xat, mayiz va maxsus ziravorlar.", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80" },
    { id: 102, name: "Qozon Kabob", category: "Milliy taomlar", price: 55000, desc: "Qizartirib qovurilgan yumshoq qo'y qovurg'asi va kartoshka.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
    { id: 103, name: "Samarqand Manti (5 dona)", category: "Milliy taomlar", price: 30000, desc: "Yupqa xamir ichida maydalangan go'sht va piyoz, smetana bilan.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&q=80" },
    { id: 104, name: "Cho'poncha Shashlik", category: "Milliy taomlar", price: 26000, desc: "Ko'mirda pishirilgan barra qo'y go'shti va achchiq-chuchuk salati.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },

    // 🇯🇵 YAPON TAOMLARI
    { id: 201, name: "Filadelfiya Sushi Set", category: "Yapon taomlari", price: 68000, desc: "Losos balig'i, Filadelfiya pishlog'i, avokado va nori (8 dona).", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
    { id: 202, name: "Yaponcha Tonkotsu Ramen", category: "Yapon taomlari", price: 46000, desc: "Boy bulyon, ugra, tuxum, go'sht va yashil piyoz.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
    { id: 203, name: "Issiq Tempura Roll", category: "Yapon taomlari", price: 54000, desc: "Qarsildoq qovurilgan roll, krevetka va unagi sousi.", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80" },
    { id: 204, name: "Tovuq Teriyaki & Guruch", category: "Yapon taomlari", price: 42000, desc: "Shirin-sho'r teriyaki sousida pishirilgan tovuq va kunjut.", image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?w=500&q=80" },

    // 🇰🇷 KOREYS TAOMLARI
    { id: 301, name: "Achchiq Ttokpokki", category: "Koreys taomlari", price: 36000, desc: "Gochujang achchiq sousida pishirilgan guruch tayoqchalari.", image: "https://images.unsplash.com/photo-1635363638580-c2809d049eee?w=500&q=80" },
    { id: 302, name: "Koreyscha Bibimbap", category: "Koreys taomlari", price: 44000, desc: "Guruch, sabzavotlar, mol go'shti, tuxum va achchiq pasta.", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=500&q=80" },
    { id: 303, name: "Kimchi Jjigae Sho'rvasi", category: "Koreys taomlari", price: 39000, desc: "An'anaviy achchiq kimchi sho'rvasi, tofu va go'sht.", image: "https://images.unsplash.com/photo-1583032015879-e5022cb87c3b?w=500&q=80" },
    { id: 304, name: "Koreyscha Qarsildoq Tovuq", category: "Koreys taomlari", price: 48000, desc: "Asal va sarimsoqli achchiq glazurdagi tovuq qanotlari.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80" },

    // 🍔 FAST FOOD
    { id: 401, name: "Double Smash Cheeseburger", category: "Fast Food", price: 36000, desc: "Ikki qavatli mol go'shti kotleti, chedder pishlog'i va maxsus sous.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
    { id: 402, name: "Pepperoni Pitsa (33 sm)", category: "Fast Food", price: 65000, desc: "Motsarella pishlog'i, dudlangan kolbasa va tomat sousi.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
    { id: 403, name: "Tovuqli Lavash + Fri", category: "Fast Food", price: 32000, desc: "Grilda pishgan tovuq, pomidor, bodring, sarimsoqli sous va fri.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80" },
    { id: 404, name: "Pishloqli Kartoshka Fri", category: "Fast Food", price: 18000, desc: "Qarsildoq kartoshka fri ustida eritilgan chedder pishloq sousi.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80" },

    // 🍰 SHIRINLIKLAR
    { id: 501, name: "Qulupnayli Chizkeyk", category: "Shirinliklar", price: 26000, desc: "Yumshoq tvorogli krem va barra qulupnay sousi.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80" },
    { id: 502, name: "Issiq Shokoladli Brauni", category: "Shirinliklar", price: 24000, desc: "Belgiya shokoladidan tayyorlangan brauni muzqaymoq bilan.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&q=80" },
    { id: 503, name: "Klassik Tiramisu", category: "Shirinliklar", price: 28000, desc: "Maskarpone pishlog'i, espresso qahvasi va kakao kukuni.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80" },
    { id: 504, name: "Shokoladli Vafli & Banan", category: "Shirinliklar", price: 25000, desc: "Qarsildoq Belgiya vaflisi, Nutella, banan va qulupnay.", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500&q=80" },

    // 🥤 ICHIMLIKLAR
    { id: 601, name: "Mojito Klassik Limonad", category: "Ichimliklar", price: 16000, desc: "Yangi yalpiz barglari, laym, muz va gazlangan suv.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80" },
    { id: 602, name: "Muzli Karamel Latte", category: "Ichimliklar", price: 22000, desc: "Tabiiy espresso, sovuq sut, muz va karamel siropi.", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80" },
    { id: 603, name: "Mango-Marakuyya Smuzi", category: "Ichimliklar", price: 24000, desc: "Tropik mango va marakuyya mevalaridan tetiklantiruvchi ichimlik.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500&q=80" },
    { id: 604, name: "Ko'k Choy (Limon va Yalpiz)", category: "Ichimliklar", price: 12000, desc: "Choynakda damlangan xushbo'y ko'k choy, limon va asal bilan.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80" }
];

let menu = JSON.parse(localStorage.getItem('smart_menu_v4')) || defaultMenu;
let orders = JSON.parse(localStorage.getItem('smart_orders_v4')) || [];
let cart = [];
let currentCategory = 'Hammasi';

function saveData() {
    localStorage.setItem('smart_menu_v4', JSON.stringify(menu));
    localStorage.setItem('smart_orders_v4', JSON.stringify(orders));
}

// Menyuni ekranga chiqarish (Qidiruv va Kategoriya bilan)
function renderMenu() {
    const grid = document.getElementById('menuGrid');
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    grid.innerHTML = '';

    const filtered = menu.filter(item => {
        const matchCat = currentCategory === 'Hammasi' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                            (item.desc && item.desc.toLowerCase().includes(searchQuery));
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">Bunday taom topilmadi 😔</p>`;
        return;
    }

    filtered.forEach(item => {
        const imgUrl = item.image || 'https://via.placeholder.com/300x200?text=Taom';
        const inCart = cart.find(c => c.id === item.id);
        const priceNum = Number(item.price) || 0;

        const actionButton = inCart
            ? `<div class="card-qty-box">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span style="font-weight: 700; min-width: 18px; text-align: center;">${inCart.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
               </div>`
            : `<button class="add-btn" onclick="addToCart(${item.id})">+ Qo'shish</button>`;

        grid.innerHTML += `
            <div class="food-card">
                <div class="img-wrapper">
                    <img src="${imgUrl}" alt="${item.name}" class="food-img" loading="lazy">
                    <span class="food-cat-badge">${item.category}</span>
                </div>
                <div class="food-info">
                    <div>
                        <h3 class="food-title">${item.name}</h3>
                        <p class="food-desc">${item.desc || "Yangi tayyorlangan mazali taom."}</p>
                    </div>
                    <div class="food-footer">
                        <div class="food-price">${priceNum.toLocaleString()} so'm</div>
                        ${actionButton}
                    </div>
                </div>
            </div>
        `;
    });
}

function filterMenu(category, btn) {
    currentCategory = category;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu();
}

function addToCart(id) {
    const product = menu.find(item => item.id === id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, price: Number(product.price) || 0, qty: 1 });
    }
    renderCart();
    renderMenu();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    renderCart();
    renderMenu();
}

function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').innerText = `${totalCount} ta`;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span>🍽️</span>
                <p>Hozircha savatcha bo'sh</p>
            </div>`;
        updateBill(0);
        return;
    }

    cartContainer.innerHTML = '';
    let subTotal = 0;

    cart.forEach(item => {
        const lineTotal = (Number(item.price) || 0) * item.qty;
        subTotal += lineTotal;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${lineTotal.toLocaleString()} so'm</div>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span style="font-weight: 700;">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });

    updateBill(subTotal);
}

function updateBill(subTotal) {
    const service = Math.round(subTotal * 0.10);
    const total = subTotal + service;

    document.getElementById('subTotal').innerText = subTotal.toLocaleString() + " so'm";
    document.getElementById('serviceFee').innerText = service.toLocaleString() + " so'm";
    document.getElementById('grandTotal').innerText = total.toLocaleString() + " so'm";
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Iltimos, avval menyudan taom tanlang!");
        return;
    }

    const table = document.getElementById('tableNumber').value;
    const subTotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0);
    const total = Math.round(subTotal * 1.10);

    const newOrder = {
        id: Date.now(),
        table: table,
        items: [...cart],
        total: total,
        status: 'Tayyorlanmoqda',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    orders.unshift(newOrder);
    saveData();

    const itemsList = cart.map(i => `• ${i.name} — <b>${i.qty} ta</b>`).join('<br>');
    document.getElementById('receiptDetails').innerHTML = `
        <strong>Joy:</strong> ${table}<br>
        <strong>Vaqt:</strong> ${newOrder.time}<br><br>
        <strong>Buyurtma:</strong><br>${itemsList}<br><br>
        <strong style="color: var(--primary-light);">Jami (10% xizmat bilan): ${total.toLocaleString()} so'm</strong>
    `;
    document.getElementById('receiptModal').style.display = 'flex';

    cart = [];
    renderCart();
    renderMenu();
}

function closeModal() {
    document.getElementById('receiptModal').style.display = 'none';
}

function switchView(view) {
    document.getElementById('clientView').style.display = view === 'client' ? 'block' : 'none';
    document.getElementById('adminView').style.display = view === 'admin' ? 'block' : 'none';
    document.getElementById('btnClient').classList.toggle('active', view === 'client');
    document.getElementById('btnAdmin').classList.toggle('active', view === 'admin');

    if (view === 'admin') renderAdmin();
}

function openAdmin() {
    const pass = prompt("Admin parolini kiriting (Parol: 1234):");
    if (pass === "1234") {
        switchView('admin');
    } else if (pass !== null) {
        alert("Noto'g'ri parol!");
    }
}

function renderAdmin() {
    const ordersTable = document.getElementById('ordersTable');
    ordersTable.innerHTML = '';
    let revenue = 0;

    orders.forEach(order => {
        revenue += order.total;
        const itemsText = order.items.map(i => `${i.name} (${i.qty})`).join(', ');
        const isDone = order.status === 'Topshirildi';

        ordersTable.innerHTML += `
            <tr>
                <td><strong>${order.table}</strong><br><small style="color: var(--text-muted);">${order.time}</small></td>
                <td>${itemsText}</td>
                <td><strong style="color: var(--primary-light);">${order.total.toLocaleString()} so'm</strong></td>
                <td><span class="status-badge ${isDone ? 'status-done' : ''}">${order.status}</span></td>
                <td>
                    ${!isDone
                        ? `<button class="add-btn" style="padding: 6px 10px; font-size: 0.78rem;" onclick="completeOrder(${order.id})">Yakunlash</button>`
                        : '✔️'}
                </td>
            </tr>
        `;
    });

    document.getElementById('statMenuCount').innerText = `${menu.length} xil`;
    document.getElementById('statOrdersCount').innerText = `${orders.length} ta`;
    document.getElementById('totalRevenue').innerText = `${revenue.toLocaleString()} so'm`;

    const adminMenu = document.getElementById('adminMenuTable');
    adminMenu.innerHTML = '';
    menu.forEach(item => {
        const priceNum = Number(item.price) || 0;
        adminMenu.innerHTML += `
            <tr>
                <td><img src="${item.image}" alt="${item.name}" class="admin-food-thumb"></td>
                <td><strong>${item.name}</strong></td>
                <td>${item.category}</td>
                <td>${priceNum.toLocaleString()} so'm</td>
                <td>
                    <div class="action-btns">
                        <button class="edit-btn" onclick="openEditFoodModal(${item.id})">✏️ Edit</button>
                        <button class="del-btn" onclick="deleteFood(${item.id})">O'chirish</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

// Taomni tahrirlash oynasini ochish
function openEditFoodModal(id) {
    const item = menu.find(food => food.id === id);
    if (!item) return;

    document.getElementById('editFoodId').value = item.id;
    document.getElementById('editFoodName').value = item.name;
    document.getElementById('editFoodCategory').value = item.category;
    document.getElementById('editFoodPrice').value = Number(item.price) || 0;
    document.getElementById('editFoodDesc').value = item.desc || "";
    document.getElementById('editFoodImage').value = item.image || "";

    document.getElementById('editFoodModal').style.display = 'flex';
}

function closeEditModal() {
    document.getElementById('editFoodModal').style.display = 'none';
}

// Tahrirlangan taomni saqlash
function saveEditedFood(e) {
    e.preventDefault();
    const id = Number(document.getElementById('editFoodId').value);
    const index = menu.findIndex(food => food.id === id);
    if (index === -1) return;

    const updatedName = document.getElementById('editFoodName').value.trim();
    const updatedCategory = document.getElementById('editFoodCategory').value;
    const updatedPrice = Number(document.getElementById('editFoodPrice').value);
    const updatedDesc = document.getElementById('editFoodDesc').value.trim() || "Yangi tayyorlangan mazali taom.";
    const updatedImage = document.getElementById('editFoodImage').value.trim() || menu[index].image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80';

    menu[index] = {
        ...menu[index],
        name: updatedName,
        category: updatedCategory,
        price: updatedPrice,
        desc: updatedDesc,
        image: updatedImage
    };

    // Savatchadagi ma'lumotlarni ham yangilash
    cart = cart.map(c => c.id === id ? {
        ...c,
        name: updatedName,
        category: updatedCategory,
        price: updatedPrice,
        desc: updatedDesc,
        image: updatedImage
    } : c);

    saveData();
    renderMenu();
    renderCart();
    renderAdmin();
    closeEditModal();
    alert("Taom muvaffaqiyatli yangilandi!");
}

function addFood(e) {
    e.preventDefault();
    const name = document.getElementById('foodName').value;
    const category = document.getElementById('foodCategory').value;
    const price = Number(document.getElementById('foodPrice').value);
    const desc = document.getElementById('foodDesc').value || "Yangi tayyorlangan mazali taom.";
    const image = document.getElementById('foodImage').value || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80';

    menu.unshift({
        id: Date.now(),
        name,
        category,
        price,
        desc,
        image
    });

    saveData();
    renderMenu();
    renderAdmin();
    e.target.reset();
    alert("Yangi taom menyuga qo'shildi!");
}

function deleteFood(id) {
    if (confirm("Rostdan ham bu taomni o'chirmoqchimisiz?")) {
        menu = menu.filter(item => item.id !== id);
        cart = cart.filter(item => item.id !== id);
        saveData();
        renderMenu();
        renderCart();
        renderAdmin();
    }
}

function completeOrder(id) {
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = 'Topshirildi';
        saveData();
        renderAdmin();
    }
}

// Ishga tushirish
renderMenu();