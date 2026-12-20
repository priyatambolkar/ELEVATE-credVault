if (sessionStorage.getItem("credVaultAdmin") !== "true") {
    window.location.href = "admin-login.html";
} else {
    const applicationsResult = document.getElementById("applicationsResult");
    const logoutButton = document.getElementById("logoutButton");

    function loadApplications() {
        const applications = readCollection("credVaultApplications");
        applicationsResult.replaceChildren();

        if (applications.length === 0) {
            applicationsResult.textContent = "No applications submitted.";
            return;
        }

        const table = document.createElement("table");
        table.className = "admin-table";
        const headerRow = document.createElement("tr");
        ["Application ID", "Name", "Phone", "Gender", "City", "State", "Status", "Action"].forEach((label) => {
            const th = document.createElement("th");
            th.textContent = label;
            headerRow.appendChild(th);
        });
        table.appendChild(headerRow);

        applications.forEach((application) => {
            const row = document.createElement("tr");
            [
                application.id,
                application.fullName,
                application.phone || "Not provided",
                application.gender,
                application.city,
                application.state,
                application.status
            ].forEach((value) => {
                const td = document.createElement("td");
                td.textContent = value;
                row.appendChild(td);
            });

            const actionCell = document.createElement("td");
            if (application.status === "Pending") {
                const issueButton = document.createElement("button");
                issueButton.type = "button";
                issueButton.textContent = "Issue";
                issueButton.className = "table-action success-button";
                issueButton.addEventListener("click", () => issueCertificate(application.id));

                const rejectButton = document.createElement("button");
                rejectButton.type = "button";
                rejectButton.textContent = "Reject";
                rejectButton.className = "table-action danger-button";
                rejectButton.addEventListener("click", () => rejectApplication(application.id));
                actionCell.append(issueButton, rejectButton);
            } else {
                actionCell.textContent = "-";
            }
            row.appendChild(actionCell);
            table.appendChild(row);
        });

        applicationsResult.appendChild(table);
    }

    function issueCertificate(applicationId) {
        const applications = readCollection("credVaultApplications");
        const certificates = readCollection("credVaultCertificates");
        const application = applications.find((item) => item.id === applicationId);

        if (!application || application.status !== "Pending") {
            return;
        }

        const certificateId = createUniqueId(
            "CERT",
            "credVaultCertificateCounter",
            certificates
        );
        application.status = "Approved";
        application.certificateId = certificateId;

        certificates.push({
            id: certificateId,
            applicationId: applicationId,
            fullName: application.fullName,
            phone: application.phone,
            status: "Valid",
            issuedAt: new Date().toISOString()
        });

        saveCollection("credVaultApplications", applications);
        saveCollection("credVaultCertificates", certificates);
        alert(`Certificate issued: ${certificateId}`);
        loadApplications();
    }

    function rejectApplication(applicationId) {
        if (!window.confirm("Reject this application?")) {
            return;
        }

        const applications = readCollection("credVaultApplications");
        const application = applications.find((item) => item.id === applicationId);

        if (!application || application.status !== "Pending") {
            return;
        }

        application.status = "Rejected";
        saveCollection("credVaultApplications", applications);
        loadApplications();
    }

    logoutButton.addEventListener("click", function () {
        sessionStorage.removeItem("credVaultAdmin");
        window.location.href = "admin-login.html";
    });

    loadApplications();
    window.addEventListener("storage", function (event) {
        if (event.key === "credVaultApplications" || event.key === "credVaultCertificates") {
            loadApplications();
        }
    });
}
