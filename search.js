// ===============================
// SEARCH PRODUCTS
// ===============================

function searchProducts() {

    let query = document.getElementById("searchInput").value.toLowerCase();

    let products = JSON.parse(localStorage.getItem("products")) || [];

    let results = document.getElementById("results");

    results.innerHTML = "";

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        results.innerHTML = "<p>No products found</p>";
        return;
    }

    filtered.forEach(p => {

        let div = document.createElement("div");
        div.className = "result-item";

        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Category: ${p.category}</p>
            <p>Stock: ${p.quantity}</p>
            <p>Sell Price: ${p.sellPrice}</p>
        `;

        results.appendChild(div);
    });
}