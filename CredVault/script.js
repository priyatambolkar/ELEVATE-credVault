const form = document.getElementById("certification");
const fullNameInput = document.getElementById("fullName");
const cityInput = document.getElementById("city");

[fullNameInput, cityInput].forEach((input) => {
    input.addEventListener("input", function () {
        input.setCustomValidity("");
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const city = cityInput.value.trim();
    const requiredTextInput = !fullName ? fullNameInput : cityInput;

    if (!fullName || !city) {
        requiredTextInput.setCustomValidity("Please enter a value that is not only spaces.");
        requiredTextInput.reportValidity();
        return;
    }

    const applications = readCollection("credVaultApplications");
    const applicationID = createUniqueId(
        "APP",
        "credVaultApplicationCounter",
        applications
    );

    const application = {
        id: applicationID,
        fullName: fullName,
        phone: document.getElementById("phone").value.trim(),
        gender: document.querySelector('input[name="gender"]:checked').value,
        city: city,
        state: document.getElementById("state").value,
        status: "Pending",
        certificateId: null,
        submittedAt: new Date().toISOString()
    };

    applications.push(application);
    saveCollection("credVaultApplications", applications);

    const result = document.getElementById("requestResult");
    result.className = "result-success";
    result.textContent = `Application submitted successfully! Application ID: ${applicationID}. Save it to track your request.`;
    form.reset();
});