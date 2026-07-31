function loadProfit() {

    let revenue = Number(localStorage.getItem("totalRevenue")) || 0;
    let cost = Number(localStorage.getItem("totalCost")) || 0;

    let profit = revenue - cost;

    document.getElementById("profitRevenue").textContent = revenue;
    document.getElementById("profitCost").textContent = cost;
    document.getElementById("profitTotal").textContent = profit;
}

window.onload = loadProfit;