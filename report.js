document.addEventListener("DOMContentLoaded", function () {

    const reportForm = document.querySelector('.reportform');
    if (!reportForm) return;

    const submitBtn = document.getElementById("submitReport"); // FIXED
    if (!submitBtn) return;

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("Please log in first.");
        window.location.href = "sign.html";
        return;
    }

    const statusButtons = document.querySelectorAll(".status a");
    let selectedStatus = "Lost";
    statusButtons[0].classList.add("active");

    statusButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            statusButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            selectedStatus = this.textContent.includes("Found") ? "Found" : "Lost";
        });
    });

    submitBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const textInputs = reportForm.querySelectorAll('input[type="text"]');
        const itemName = textInputs[0].value.trim();
        const location = textInputs[1].value.trim();
        const category = document.getElementById("Category").value;
        const description = document.getElementById("Description").value.trim();
        const date = document.getElementById("Date").value;
        const imageInput = document.getElementById("Image");

        if (!itemName || category === "1" || !description || !location || !date) {
            alert("Please complete all required fields.");
            return;
        }

        if (imageInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = function (e) {
                saveReport(e.target.result);
            };
            reader.readAsDataURL(imageInput.files[0]);
        } else {
            saveReport(null);
        }

        function saveReport(imageData) {

            const report = {
                id: Date.now(),
                status: selectedStatus,
                itemName,
                category: category,
                description,
                location,
                date,
                image: imageData,
                submittedBy: loggedInUser.firstName + " " + loggedInUser.lastName,
                matNo: loggedInUser.matNo
            };

            let reports = JSON.parse(localStorage.getItem("sdu_reports")) || [];
            reports.push(report);

            localStorage.setItem("sdu_reports", JSON.stringify(reports));

            alert("Report submitted successfully!");
            reportForm.reset();
        }
    });
});