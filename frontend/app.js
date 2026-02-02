const form = document.getElementById("survey-form");
const toast = document.getElementById("toast");

const showToast = (message, isError = false) => {
  toast.textContent = message;
  toast.style.background = isError ? "#b91c1c" : "#111827";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
};

const getConfig = () => {
  if (!window.CSAT_CONFIG) {
    return { apiBaseUrl: "" };
  }
  return window.CSAT_CONFIG;
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const rating = formData.get("rating");

  if (!rating) {
    showToast("Please select a satisfaction rating.", true);
    return;
  }

  const payload = {
    projectId: formData.get("projectId"),
    customerName: formData.get("customerName"),
    email: formData.get("email"),
    customerName: formData.get("customerName") || "Anonymous",
    email: formData.get("email") || null,
    rating: Number(rating),
    deliveryQuality: formData.get("deliveryQuality"),
    comment: formData.get("comment") || "",
    followUp: Boolean(formData.get("followUp")),
    submittedAt: new Date().toISOString(),
  };

  const { apiBaseUrl } = getConfig();

  if (!apiBaseUrl || apiBaseUrl.includes("YOUR_API_ID")) {
    showToast(
      "Set your API Gateway URL in frontend/config.js before submitting.",
      true
    );
    return;
  }

  try {
    const response = await fetch(`${apiBaseUrl}/feedback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Submission failed");
    }

    form.reset();
    showToast("Thanks! Your delivery feedback is saved.");
  } catch (error) {
    showToast(`Submission failed: ${error.message}`, true);
  }
});
