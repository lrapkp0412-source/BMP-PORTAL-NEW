let complaintForm = document.getElementById("complaintForm");
let tableBody = document.querySelector("#complaintTable tbody");

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

function updateStats() {
    let total = complaints.length;
    let resolved = complaints.filter(c => c.status === "Resolved").length;
    let pending = complaints.filter(c => c.status === "Pending").length;
    let fake = complaints.filter(c => c.status === "Fake").length;
    
    document.getElementById("totalCount").textContent = total;
    document.getElementById("resolvedCount").textContent = resolved;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("fakeCount").textContent = fake;
}

function renderTable() {
    tableBody.innerHTML = "";
    complaints.forEach(c => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${c.id}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.message}</td>
            <td>${c.status}</td>
        `;
        tableBody.appendChild(row);
    });
}

function addComplaint(name, phone, message) {
    let id = "BMP-" + (complaints.length + 1);
    complaints.push({ id, name, phone, message, status: "Pending" });
    localStorage.setItem("complaints", JSON.stringify(complaints));
    updateStats();
    renderTable();
}

complaintForm.addEventListener("submit", function(e){
    e.preventDefault();
    let name = this.querySelector("input[placeholder='Your Name']").value;
    let phone = this.querySelector("input[placeholder='Phone Number']").value;
    let message = this.querySelector("textarea").value;
    addComplaint(name, phone, message);
    this.reset();
});

updateStats();
renderTable();