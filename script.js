function calculateTotal() {
    let item1 = parseFloat(document.getElementById("item1").value) || 0;
    let item2 = parseFloat(document.getElementById("item2").value) || 0;
    let item3 = parseFloat(document.getElementById("item3").value) || 0;
    let item4 = parseFloat(document.getElementById("item4").value) || 0;

    let total = item1 + item2 + item3 + item4;

    document.getElementById("total").value = "₱ " + total.toFixed(2);

    return total;
}

function calculateChange() {
    let total = calculateTotal();
    let payment = parseFloat(document.getElementById("payment").value) || 0;
    let change = payment - total;

    if (change >= 0) {
        document.getElementById("change").value = "₱ " + change.toFixed(2);
    } else {
        document.getElementById("change").value = "Insufficient Payment";
    }

    return change;
}

