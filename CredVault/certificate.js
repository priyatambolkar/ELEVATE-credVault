const requestedCertificateId = new URLSearchParams(window.location.search).get("id");
const certificateId = requestedCertificateId ? requestedCertificateId.toUpperCase() : "";
const certificate = readCollection("credVaultCertificates").find(
    (item) => item.id === certificateId && item.status !== "Revoked"
);
const message = document.getElementById("certificateMessage");
const certificateCard = document.getElementById("certificateCard");
const printButton = document.getElementById("printButton");

if (certificate) {
    document.getElementById("certificateHolder").textContent = certificate.fullName;
    document.getElementById("certificateId").textContent = certificate.id;
    document.getElementById("applicationId").textContent = certificate.applicationId;
    document.getElementById("issueDate").textContent = certificate.issuedAt
        ? new Date(certificate.issuedAt).toLocaleDateString()
        : "Date not recorded";
    message.textContent = "";
    certificateCard.hidden = false;
    printButton.hidden = false;
} else {
    message.className = "result-error";
    message.textContent = "Certificate not found or has been revoked.";
}

printButton.addEventListener("click", function () {
    window.print();
});
