const trackForm = document.getElementById("trackForm");

function showApplicationStatus() {
    const appId = document.getElementById("applicationId").value.trim().toUpperCase();
    const result = document.getElementById("trackResult");
    const applications = readCollection("credVaultApplications");
    const application = applications.find((item) => item.id === appId);

    if (application) {
        result.className = application.status === "Rejected" ? "result-error" : "result-success";
        result.replaceChildren();
        const title = document.createElement("p");
        title.textContent = `Application ${application.id} found`;
        const details = document.createElement("p");
        details.textContent =
            `Name: ${application.fullName} | Status: ${application.status} | ` +
            `Submitted on: ${application.submittedAt ? new Date(application.submittedAt).toLocaleDateString() : "Date not recorded"}`;
        const certificateText = application.certificateId
            ? `Certificate ID: ${application.certificateId}`
            : "";
        if (certificateText) {
            const certificate = document.createElement("p");
            certificate.textContent = certificateText;
            result.append(title, details, certificate);
        } else {
            result.append(title, details);
        }
    } else {
        result.className = "result-error";
        result.textContent = "Application ID not found!";
    }
}

trackForm.addEventListener("submit", function (event) {
    event.preventDefault();
    showApplicationStatus();
});

window.addEventListener("storage", function (event) {
    if (event.key === "credVaultApplications" && document.getElementById("applicationId").value.trim()) {
        showApplicationStatus();
    }
});