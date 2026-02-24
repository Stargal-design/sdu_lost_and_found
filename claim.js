document.addEventListener("DOMContentLoaded", function () {

    const claimForm = document.querySelector(".claimform");
    if (!claimForm) return;

    const submitBtn = claimForm.querySelector("a"); // anchor submit link

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("Please log in first to claim items.");
        window.location.href = "sign.html";
        return;
    }

    submitBtn.addEventListener("click", function (e) {
        e.preventDefault();

        // Grab input values
        const itemNameInput = claimForm.querySelector('input[placeholder*="bag, phone"]').value.trim().toLowerCase();
        const locationInput = claimForm.querySelector('input[placeholder*="FOC"]').value.trim().toLowerCase();
        const verificationDetails = claimForm.querySelector("textarea").value.trim().toLowerCase();

        if (!itemNameInput || !locationInput || !verificationDetails) {
            alert("Please complete all fields to submit your claim.");
            return;
        }

        // Get all reports
        const reports = JSON.parse(localStorage.getItem("sdu_reports")) || [];

        // Smart match Found items
        let matched = false;
        reports.forEach(report => {
            if (
                report.status === "Found" &&
                report.itemName.toLowerCase() === itemNameInput &&
                report.location.toLowerCase().includes(locationInput) &&
                report.description.toLowerCase().includes(verificationDetails)
            ) {
                report.status = "Claimed"; // mark report as claimed
                matched = true;

                // Save claim
                let claims = JSON.parse(localStorage.getItem("sdu_claims")) || [];
                claims.push({
                    claimId: Date.now(),
                    claimedBy: loggedInUser.firstName + " " + loggedInUser.lastName,
                    itemId: report.id,
                    itemName: report.itemName,
                    verificationDetails,
                    status: "Approved"
                });
                localStorage.setItem("sdu_claims", JSON.stringify(claims));
            }
        });

        if (matched) {
            localStorage.setItem("sdu_reports", JSON.stringify(reports));
            alert("Your claim was approved successfully!");
        } else {
            alert("No matching found item could be verified. Please check your details.");
        }

        claimForm.reset();
    });

});