document.addEventListener("DOMContentLoaded", function () {

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    // 🔒 Restrict access
    if (!loggedInUser || loggedInUser.role !== "admin") {
        alert("Access Denied. Admins only.");
        window.location.href = "dashboard.html";
        return;
    }

    const container = document.getElementById("claimsContainer");

    const claims = JSON.parse(localStorage.getItem("sdu_claims")) || [];
    const reports = JSON.parse(localStorage.getItem("sdu_reports")) || [];

    if (claims.length === 0) {
        container.innerHTML = "<p>No claim requests available.</p>";
        return;
    }

    claims.forEach(claim => {

        const claimCard = document.createElement("div");
        claimCard.classList.add("claim-card");

        claimCard.innerHTML = `
            <h3>${claim.itemName}</h3>
            <p><strong>Claimed By:</strong> ${claim.claimedBy}</p>
            <p><strong>Location:</strong> ${claim.location}</p>
            <p><strong>Verification:</strong> ${claim.verificationDetails}</p>
            <p><strong>Status:</strong> 
                <span class="status ${claim.status.toLowerCase()}">
                    ${claim.status}
                </span>
            </p>
        `;

        if (claim.status === "Pending") {

            const buttonGroup = document.createElement("div");
            buttonGroup.classList.add("btn-group");

            const approveBtn = document.createElement("button");
            approveBtn.textContent = "Approve";
            approveBtn.classList.add("approve-btn");

            const rejectBtn = document.createElement("button");
            rejectBtn.textContent = "Reject";
            rejectBtn.classList.add("reject-btn");

            // ✅ APPROVE
            approveBtn.addEventListener("click", function () {

                claim.status = "Approved";

                // Reject others for same item
                claims.forEach(c => {
                    if (c.itemId === claim.itemId && c.claimId !== claim.claimId) {
                        c.status = "Rejected";
                    }
                });

                // Update item status
                const item = reports.find(r => r.id === claim.itemId);
                if (item) item.status = "Claimed";

                localStorage.setItem("sdu_claims", JSON.stringify(claims));
                localStorage.setItem("sdu_reports", JSON.stringify(reports));

                alert("Claim Approved.");
                location.reload();
            });

            // ❌ REJECT
            rejectBtn.addEventListener("click", function () {

                claim.status = "Rejected";

                localStorage.setItem("sdu_claims", JSON.stringify(claims));

                alert("Claim Rejected.");
                location.reload();
            });

            buttonGroup.appendChild(approveBtn);
            buttonGroup.appendChild(rejectBtn);
            claimCard.appendChild(buttonGroup);
        }

        container.appendChild(claimCard);
    });

});