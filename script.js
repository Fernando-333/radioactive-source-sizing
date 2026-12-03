
function calculateActivity() {

    // 1. Read input parameters
    const dose = Number(document.getElementById("dose").value);
    const distance = Number(document.getElementById("distance").value);
    const gamma = Number(document.getElementById("gamma").value);
    const steel = Number(document.getElementById("steel").value);
    const product = Number(document.getElementById("product").value);

    // 2. Validate input parameters
    if (
        !Number.isFinite(dose) || dose <= 0 ||
        !Number.isFinite(distance) || distance <= 0 ||
        !Number.isFinite(gamma) || gamma <= 0 ||
        !Number.isFinite(steel) || steel < 0 ||
        !Number.isFinite(product) || product < 0
    ) {
        document.getElementById("activity").textContent = "Invalid data";
        document.getElementById("status").textContent =
            "Check the input values. Dose, distance and gamma must be positive. Attenuation exponents cannot be negative.";
        document.getElementById("breakdown").textContent = "";
        return;
    }

    // 3. Calculate total attenuation exponent
    const totalExponent = steel + product;

    // 4. Calculate theoretical source activity
    // A = (D × r² / Gamma) × exp(sum of mu × x)
    const activity =
        (dose * Math.pow(distance, 2) / gamma) *
        Math.exp(totalExponent);

    // 5. Calculate intermediate values
    const geometricFactor =
        (dose * Math.pow(distance, 2)) / gamma;

    const attenuationFactor = Math.exp(totalExponent);

    // 6. Display results
    const format = (value) =>
        value.toLocaleString("en-US", {
            maximumFractionDigits: 6
        });

    document.getElementById("activity").textContent =
        format(activity) + " mCi";

    document.getElementById("status").textContent =
        "Theoretical activity calculated successfully.";

    document.getElementById("breakdown").textContent =
        "Dose rate: " + format(dose) + " µSv/h\n" +
        "Distance: " + format(distance) + " m\n" +
        "Gamma constant: " + format(gamma) + " µSv·m²/(h·mCi)\n\n" +
        "Steel attenuation exponent: " + format(steel) + "\n" +
        "Product attenuation exponent: " + format(product) + "\n" +
        "Total attenuation exponent: " + format(totalExponent) + "\n\n" +
        "Geometric factor: " + format(geometricFactor) + "\n" +
        "Attenuation factor: " + format(attenuationFactor) + "\n\n" +
        "Theoretical source activity: " + format(activity) + " mCi";
}
