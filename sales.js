// ===============================
// LOAD SALES HISTORY
// ===============================

function loadSales() {

    let history = JSON.parse(localStorage.getItem("salesHistory")) || [];

    let container = document.getElementById("historyList");

    container.innerHTML = "";

    let totalRevenue = 0;

    history.forEach(day => {

        let dayDiv = document.createElement("div");
        dayDiv.className = "day";

        let html = `<h3>${day.date}</h3>`;

        let dayTotal = 0;

        day.sales.forEach(item => {

            let value = item.price * item.quantity;
            dayTotal += value;

            html += `
                <div class="item">
                    ${item.name} → ${item.quantity} × ${item.price} = ${value}
                </div>
            `;
        });

        totalRevenue += dayTotal;

        html += `<p>Total: ${dayTotal}</p>`;

        dayDiv.innerHTML = html;

        container.appendChild(dayDiv);
    });

    document.getElementById("totalRevenue").textContent = totalRevenue;
    document.getElementById("totalDays").textContent = history.length;
}

// ===============================
// INIT
// ===============================

window.onload = loadSales;