









// =========================:======
// STORAGE KEYS
// ===============================





function goToSales() {
    window.location.href = "sales.html";
}

const DAILY_KEY = "dailySales";
const HISTORY_KEY = "salesHistory";

// ===============================
// STOCK MODAL
// ===============================

function showAddStock() {
    document.getElementById("stockModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("stockModal").style.display = "none";
    clearForm();
}

// ===============================
// SAVE STOCK
// ===============================

function saveStock() {

    let name = document.getElementById("productName").value.trim();
    let category = document.getElementById("category").value.trim();
    let buyPrice = Number(document.getElementById("buyPrice").value);
    let sellPrice = Number(document.getElementById("sellPrice").value);
    let quantity = Number(document.getElementById("quantity").value);

    if (!name || !category || buyPrice <= 0 || sellPrice <= 0 || quantity <= 0) {
        alert("Fill all fields correctly");
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let existing = products.find(p =>
        p.name.toLowerCase() === name.toLowerCase()
    );

    if (existing) {
        existing.quantity += quantity;
        existing.buyPrice = buyPrice;
        existing.sellPrice = sellPrice;
    } else {
        products.push({
            id: Date.now(),
            name,
            category,
            buyPrice,
            sellPrice,
            quantity
        });
    }

    localStorage.setItem("products", JSON.stringify(products));

    updateDashboard();
    loadInventory();

    alert("Stock saved successfully");

    closeModal();
}

// ===============================
// CLEAR FORM
// ===============================

function clearForm() {

    document.getElementById("productName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("buyPrice").value = "";
    document.getElementById("sellPrice").value = "";
    document.getElementById("quantity").value = "";
}

// ===============================
// DASHBOARD
// ===============================

function updateDashboard() {

    let products = JSON.parse(localStorage.getItem("products")) || [];

    document.getElementById("totalProducts").textContent = products.length;

    let totalStock = 0;
    products.forEach(p => totalStock += p.quantity);

    document.getElementById("totalStock").textContent = totalStock;

    let revenue = Number(localStorage.getItem("totalRevenue")) || 0;

    document.getElementById("todaySales").textContent =
        revenue.toLocaleString();
        
        // ===== LOW STOCK ALERT =====

let lowStock = products.filter(product => product.quantity <= 5);

let alertText = document.getElementById("lowStockCount");

if (lowStock.length === 0) {
    alertText.textContent = "No low stock items";
} else if (lowStock.length === 1) {
    alertText.textContent = "1 product needs restocking";
} else {
    alertText.textContent = `${lowStock.length} products need restocking`;
}
}

// ===============================
// LOW STOCK
// ===============================
function showLowStock() {

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let lowStock = products.filter(p => p.quantity <= 5);

    let section = document.getElementById("inventorySection");
    section.style.display = "block";

    let container = document.getElementById("inventoryList");
    container.innerHTML = "";

    if (lowStock.length === 0) {
        container.innerHTML = "<p style='color:#B8C4C8'>No low stock items 🎉</p>";
        return;
    }

    lowStock.forEach(p => {

        let div = document.createElement("div");
        div.className = "product-item";

        div.innerHTML = `
    <h3>${p.name}</h3>
    <p>Category: ${p.category}</p>
    <p>Buy: ${p.buyPrice}</p>
    <p>Sell: ${p.sellPrice}</p>
    <p>Stock: ${p.quantity}</p>
`;
div.onclick = () => openProductModal(p.id);
        container.appendChild(div);
    });
}
//----- modal----//
// ===============================
// PRODUCT MODAL
// ===============================

function openProductModal(id) {

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("editId").value = product.id;
    document.getElementById("editName").value = product.name;
    document.getElementById("editCategory").value = product.category;
    document.getElementById("editBuy").value = product.buyPrice;
    document.getElementById("editSell").value = product.sellPrice;
    document.getElementById("editQty").value = product.quantity;

    document.getElementById("productModal").style.display = "flex";
}

//===== close modal ====//
function closeProductModal() {
    document.getElementById("productModal").style.display = "none";
}

//=====update product====//
function updateProduct() {

    let id = Number(document.getElementById("editId").value);

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let product = products.find(p => p.id === id);

    if (!product) return;

    product.name = document.getElementById("editName").value;
    product.category = document.getElementById("editCategory").value;
    product.buyPrice = Number(document.getElementById("editBuy").value);
    product.sellPrice = Number(document.getElementById("editSell").value);
    product.quantity = Number(document.getElementById("editQty").value);

    localStorage.setItem("products", JSON.stringify(products));

    updateDashboard();
    loadInventory();

    alert("Product updated");

    closeProductModal();
}

//========delete product======//

function deleteFromModal() {

    let id = Number(document.getElementById("editId").value);

    let confirmDelete = confirm("Delete this product?");
    if (!confirmDelete) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products = products.filter(p => p.id !== id);

    localStorage.setItem("products", JSON.stringify(products));

    updateDashboard();
    loadInventory();

    alert("Product deleted");

    closeProductModal();
}



// ===============================
// INVENTORY
// ===============================

function showInventory() {

    let section = document.getElementById("inventorySection");

    section.style.display = (section.style.display === "block") ? "none" : "block";

    loadInventory();
}

function loadInventory() {

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("inventoryList");

    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p style='color:#B8C4C8'>No products found</p>";
        return;
    }

    products.forEach(p => {

        let div = document.createElement("div");
        div.className = "product-item";

        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Category: ${p.category}</p>
            <p>Buy: ${p.buyPrice}</p>
            <p>Sell: ${p.sellPrice}</p>
            <p>Stock: ${p.quantity}</p>
        `;

        // 🔥 THIS IS THE CLICK FIX
        div.addEventListener("click", function () {
            openProductModal(p.id);
        });

        div.style.cursor = "pointer";

        container.appendChild(div);
    });
}

// ===============================
// SALES SYSTEM
// ===============================

function showRecordSale() {

    document.getElementById("saleModal").style.display = "flex";

    loadSaleProducts();
}

function closeSaleModal() {
    document.getElementById("saleModal").style.display = "none";
}

function loadSaleProducts() {

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let select = document.getElementById("saleProduct");

    select.innerHTML = "";

    products.forEach(p => {

        let option = document.createElement("option");
        option.value = p.name;
        option.textContent = `${p.name} (Stock: ${p.quantity})`;
        select.appendChild(option);
    });
}

// ===============================
// SAVE SALE (CORE LOGIC)
// ===============================

function saveSale() {

    // 1. GET INPUTS
    let productName = document.getElementById("saleProduct").value;
    let quantity = Number(document.getElementById("saleQuantity").value);

    // 2. VALIDATION
    if (!productName) {
        alert("Select a product");
        return;
    }

    if (!quantity || quantity <= 0) {
        alert("Enter valid quantity");
        return;
    }

    // 3. GET PRODUCT
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let product = products.find(p => p.name === productName);

    if (!product) {
        alert("Product not found");
        return;
    }

    if (product.quantity < quantity) {
        alert("Not enough stock");
        return;
    }

    // 4. CALCULATIONS
    let costValue = product.buyPrice * quantity;
    let saleValue = product.sellPrice * quantity;

    // 5. SAVE COST (TOTAL COST)
    let totalCost = parseFloat(localStorage.getItem("totalCost"));
if (isNaN(totalCost)) totalCost = 0;

    totalCost += costValue;
    localStorage.setItem("totalCost", totalCost);

    // 6. SAVE REVENUE (TOTAL REVENUE)
    let totalRevenue = parseFloat(localStorage.getItem("totalRevenue"));
if (isNaN(totalRevenue)) totalRevenue = 0;
        totalRevenue += saleValue;
    localStorage.setItem("totalRevenue", totalRevenue);

    // 7. UPDATE STOCK
    product.quantity -= quantity;
    localStorage.setItem("products", JSON.stringify(products));

    // 8. DAILY SALES TRACKING
    let daily = JSON.parse(localStorage.getItem(DAILY_KEY)) || [];

    let existing = daily.find(i => i.name === product.name);

    if (existing) {
        existing.quantity += quantity;
    } else {
        daily.push({
            name: product.name,
            quantity: quantity,
            price: product.sellPrice
        });
    }

    localStorage.setItem(DAILY_KEY, JSON.stringify(daily));

    // 9. UPDATE UI
    updateDashboard();
    loadInventory();

    // 10. RESET + CLOSE
    alert("Sale recorded successfully");

    closeSaleModal();
    document.getElementById("saleQuantity").value = "";
}

// ===============================
// DAILY SALES MODULE
// ===============================

function showDailySales() {

    let data = JSON.parse(localStorage.getItem(DAILY_KEY)) || [];

    let section = document.getElementById("inventorySection");
    section.style.display = "block";

    let container = document.getElementById("inventoryList");
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p style='color:#B8C4C8'>No sales today</p>";
        return;
    }

    data.forEach(item => {

        let div = document.createElement("div");
        div.className = "product-item";

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Sold Today: ${item.quantity}</p>
        `;

        container.appendChild(div);
    });

    let btn = document.createElement("button");
    btn.innerText = "Send to History";
    btn.style.marginTop = "10px";
    btn.style.padding = "10px";
    btn.style.background = "#02F5A1";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";

    btn.onclick = sendToHistory;

    container.appendChild(btn);
}

// ===============================
// SEND TO HISTORY
// ===============================

function sendToHistory() {

    let daily = JSON.parse(localStorage.getItem(DAILY_KEY)) || [];
    let history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

    if (daily.length === 0) {
        alert("No sales to send");
        return;
    }

    history.push({
        date: new Date().toLocaleDateString(),
        sales: daily
    });

    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    localStorage.removeItem(DAILY_KEY);

    alert("Sent to history");

    showDailySales();
}

// ===============================
// INIT
// ===============================

window.onload = function () {
    updateDashboard();
    loadInventory();
};

// ===============================
// PRODUCT MODAL (CLEAN VERSION)
// ===============================

// ===============================
// PRODUCT MODAL (FINAL CLEAN)
// ===============================

function openProductModal(id) {

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("editId").value = product.id;
    document.getElementById("editName").value = product.name;
    document.getElementById("editCategory").value = product.category;
    document.getElementById("editBuy").value = product.buyPrice;
    document.getElementById("editSell").value = product.sellPrice;
    document.getElementById("editQty").value = product.quantity;

    document.getElementById("productModal").style.display = "flex";
}

function closeProductModal() {
    document.getElementById("productModal").style.display = "none";
}

function updateProduct() {

    let id = Number(document.getElementById("editId").value);

    let products = JSON.parse(localStorage.getItem("products")) || [];
    let product = products.find(p => p.id === id);

    if (!product) return;

    product.name = document.getElementById("editName").value;
    product.category = document.getElementById("editCategory").value;
    product.buyPrice = Number(document.getElementById("editBuy").value);
    product.sellPrice = Number(document.getElementById("editSell").value);
    product.quantity = Number(document.getElementById("editQty").value);

    localStorage.setItem("products", JSON.stringify(products));

    updateDashboard();
    loadInventory();

    alert("Product updated");

    closeProductModal();
}

function deleteProduct() {

    let id = Number(document.getElementById("editId").value);

    if (!confirm("Delete this product?")) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products = products.filter(p => p.id !== id);

    localStorage.setItem("products", JSON.stringify(products));

    updateDashboard();
    loadInventory();

    alert("Product deleted");

    closeProductModal();
}

function goToProfit() {
    window.location.href = "profit.html";
}