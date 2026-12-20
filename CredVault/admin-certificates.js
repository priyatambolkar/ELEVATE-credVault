if (sessionStorage.getItem("credVaultAdmin") !== "true") {
    window.location.href = "admin-login.html";
} else {
    const certificatesResult = document.getElementById("certificatesResult");
    const logoutButton = document.getElementById("logoutButton");

    function loadCertificates() {
        const certificates = readCollection("credVaultCertificates");
        const applications = readCollection("credVaultApplications");
        certificatesResult.replaceChildren();

        if (certificates.length === 0) {
            certificatesResult.textContent = "No certificates issued.";
            return;
        }

        const table = document.createElement("table");
        table.className = "admin-table";
        const headerRow = document.createElement("tr");
        ["Certificate ID", "Name", "Phone", "City", "State", "Issued On", "Status", "Action"].forEach((label) => {
            const th = document.createElement("th");
            th.textContent = label;
            headerRow.appendChild(th);
        });
        table.appendChild(headerRow);

        certificates.forEach((certificate) => {
            const application = applications.find((item) => item.id === certificate.applicationId);
            const row = document.createElement("tr");
            [
                certificate.id,
                certificate.fullName,
                certificate.phone || (application ? application.phone : "Not provided"),
                application ? application.city : "Not recorded",
                application ? application.state : "Not recorded",
                certificate.issuedAt ? new Date(certificate.issuedAt).toLocaleDateString() : "Date not recorded",
                certificate.status || "Valid"
            ].forEach((value) => {
                const td = document.createElement("td");
                td.textContent = value;
                row.appendChild(td);
            });

            const actionCell = document.createElement("td");
            if (certificate.status !== "Revoked") {
                const viewLink = document.createElement("a");
                viewLink.className = "secondary-link";
                viewLink.href = `certificate.html?id=${encodeURIComponent(certificate.id)}`;
                viewLink.textContent = "View / Print";
                actionCell.appendChild(viewLink);
            }

            const revokeButton = document.createElement("button");
            revokeButton.type = "button";
            revokeButton.className = "danger-button";
            revokeButton.style.marginLeft = "6px";
            revokeButton.textContent = "Revoke";
            revokeButton.disabled = certificate.status === "Revoked";
            if (revokeButton.disabled) {
                revokeButton.textContent = "Revoked";
            } else {
                revokeButton.addEventListener("click", () => revokeCertificate(certificate.id));
            }

            actionCell.appendChild(revokeButton);
            row.appendChild(actionCell);
            table.appendChild(row);
        });
        certificatesResult.appendChild(table);
    }

    function revokeCertificate(certificateId) {
        if (!window.confirm("Revoke this certificate?")) {
            return;
        }

        const certificates = readCollection("credVaultCertificates");
        const certificate = certificates.find((item) => item.id === certificateId);
        if (!certificate || certificate.status === "Revoked") {
            return;
        }
        certificate.status = "Revoked";
        saveCollection("credVaultCertificates", certificates);
        loadCertificates();
    }

    logoutButton.addEventListener("click", function () {
        sessionStorage.removeItem("credVaultAdmin");
        window.location.href = "admin-login.html";
    });

    loadCertificates();
    window.addEventListener("storage", function (event) {
        if (event.key === "credVaultCertificates" || event.key === "credVaultApplications") {
            loadCertificates();
        }
    });
}
