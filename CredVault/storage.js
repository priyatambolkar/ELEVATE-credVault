function readCollection(key) {
    const savedData = localStorage.getItem(key);

    if (!savedData) {
        return [];
    }

    const records = JSON.parse(savedData);

    if (!Array.isArray(records)) {
        throw new Error(`${key} must contain a list of records.`);
    }

    return records;
}

function saveCollection(key, records) {
    localStorage.setItem(key, JSON.stringify(records));
}

function createUniqueId(prefix, counterKey, records) {
    let largestNumber = Number(localStorage.getItem(counterKey)) || 0;

    records.forEach((record) => {
        if (typeof record.id === "string" && record.id.startsWith(`${prefix}-`)) {
            const number = Number(record.id.slice(prefix.length + 1));
            if (Number.isInteger(number)) {
                largestNumber = Math.max(largestNumber, number);
            }
        }
    });

    largestNumber += 1;
    localStorage.setItem(counterKey, String(largestNumber));
    return `${prefix}-${String(largestNumber).padStart(4, "0")}`;
}
