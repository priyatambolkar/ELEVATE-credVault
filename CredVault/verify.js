const verifyForm = document.getElementById("verifyForm");

verifyForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const certificateId = document.getElementById("certificateId").value.trim().toUpperCase();
    const result = document.getElementById("verifyResult");
    const certificates = readCollection("credVaultCertificates");
    const certificate = certificates.find((item) => item.id === certificateId);

    if (certificate) {
        if (certificate.status === "Revoked") {
            result.className = "result-error";
            result.textContent = "Certificate has been revoked.";
            return;
        }
        result.className = "result-success";
        result.replaceChildren();

        const message = document.createElement("p");
        message.textContent =
            `Certificate ${certificate.id} is valid. Name: ${certificate.fullName}. ` +
            `Phone: ${certificate.phone || "Not provided"}. ` +
            `Issued on: ${certificate.issuedAt ? new Date(certificate.issuedAt).toLocaleDateString() : "Date not recorded"}. ` +
            `Status: ${certificate.status || "Valid"}.` +
            ` Application: ${certificate.applicationId}.`;

        const certificateLink = document.createElement("a");
        certificateLink.className = "primary-link";
        certificateLink.href = `certificate.html?id=${encodeURIComponent(certificate.id)}`;
        certificateLink.textContent = "View / Print Certificate";

        result.append(message, certificateLink);
    } else {
        result.className = "result-error";
        result.textContent = "Invalid Certificate ID";
    }
});