console.log("View Report JS Loaded");

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("itemsContainer");

    const reports = JSON.parse(localStorage.getItem("sdu_reports")) || [];

    if (reports.length === 0) {
        container.innerHTML = `
            <div class="itemreported">
                <h4>No items reported yet.</h4>
                <p>Check back later or be the first to report something you've lost or found.</p>
                <a href="report.html">Post a Report</a>
            </div>
        `;
        return;
    }

    reports.forEach(function (report) {

        const itemDiv = document.createElement("div");
        itemDiv.classList.add("item-card");

      itemDiv.innerHTML = `
    ${report.image ? `<img src="${report.image}" class="report-img">` : ""}
    <h4>${report.itemName}</h4>
    <p><strong>Status:</strong> ${report.status}</p>
    <p><strong>Category:</strong> ${report.category}</p>
    <p><strong>Description:</strong> ${report.description}</p>
    <p><strong>Location:</strong> ${report.location}</p>
    <p><strong>Date:</strong> ${report.date}</p>
    <p><strong>Submitted By:</strong> ${report.submittedBy}</p>
`;

        container.appendChild(itemDiv);
    });

});