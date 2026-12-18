const form = document.querySelector("#property-form");
const locationInput = document.querySelector("#location");
const locationOptions = document.querySelector("#location-options");
const priceOutput = document.querySelector("#price");
const resultCaption = document.querySelector("#result-caption");
const statusMessage = document.querySelector("#form-status");
const predictButton = document.querySelector("#predict-button");

let locations = [];

function showFieldError(name, message) {
  const input = document.querySelector(`#${name}`);
  const error = document.querySelector(`#${name}-error`);
  input.setAttribute("aria-invalid", message ? "true" : "false");
  error.textContent = message;
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.dataset.error = String(isError);
}

async function loadLocations() {
  const response = await fetch("/locations");
  if (!response.ok) {
    throw new Error("Neighborhoods couldn't be loaded. Refresh the page to try again.");
  }
  const data = await response.json();
  locations = data.locations;
  const fragment = document.createDocumentFragment();
  for (const location of locations) {
    const option = document.createElement("option");
    option.value = location;
    fragment.append(option);
  }
  locationOptions.replaceChildren(fragment);
}

function validateForm() {
  let valid = true;
  const location = locationInput.value.trim();
  if (!locations.some((available) => available.toLowerCase() === location.toLowerCase())) {
    showFieldError("location", "Choose a neighborhood from the suggestions.");
    valid = false;
  } else {
    showFieldError("location", "");
  }

  const areaText = document.querySelector("#area").value.replaceAll(",", "").trim();
  const area = Number(areaText);
  if (!areaText || !Number.isFinite(area) || area <= 0) {
    showFieldError("area", "Enter an area greater than 0 sq ft.");
    valid = false;
  } else {
    showFieldError("area", "");
  }

  const numericValues = {};
  for (const name of ["bedrooms", "baths"]) {
    const input = document.querySelector(`#${name}`);
    const value = input.value.trim();
    const parsed = Number(value);
    if (!value || !Number.isInteger(parsed) || parsed < 0) {
      showFieldError(name, `Enter a whole number of ${name === "baths" ? "bathrooms" : name} (0 or more).`);
      valid = false;
    } else {
      showFieldError(name, "");
      numericValues[name] = parsed;
    }
  }
  return valid ? { location, area, ...numericValues } : null;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = validateForm();
  if (!values) {
    setStatus("Please check the highlighted property details.", true);
    return;
  }

  predictButton.disabled = true;
  predictButton.querySelector("span").textContent = "Estimating...";
  setStatus("Calculating your estimate...");
  try {
    const response = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        area_sqft: values.area,
        location: values.location,
        bedrooms: values.bedrooms,
        baths: values.baths,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      const detail = typeof data.detail === "string" ? data.detail : "Please check your details and try again.";
      throw new Error(detail);
    }

    priceOutput.replaceChildren(
      document.createTextNode("PKR "),
      Object.assign(document.createElement("span"), {
        textContent: new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(data.predicted_price),
      }),
    );
    resultCaption.textContent = "Estimated value based on the property details you provided.";
    setStatus("Estimate ready.");
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "We couldn't calculate this estimate. Please try again.", true);
  } finally {
    predictButton.disabled = false;
    predictButton.querySelector("span").textContent = "Get my estimate";
  }
});

form.addEventListener("reset", () => {
  for (const name of ["location", "area", "bedrooms", "baths"]) {
    showFieldError(name, "");
  }
  priceOutput.replaceChildren(document.createTextNode("PKR "), Object.assign(document.createElement("span"), { textContent: "—" }));
  resultCaption.textContent = "Your estimate will appear here once you enter the property details.";
  setStatus("");
});

for (const name of ["location", "area", "bedrooms", "baths"]) {
  document.querySelector(`#${name}`).addEventListener("input", () => showFieldError(name, ""));
}

loadLocations().catch((error) => {
  setStatus(error.message, true);
});
