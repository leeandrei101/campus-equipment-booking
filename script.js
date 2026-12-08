document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservationForm");
  const errorBox = document.getElementById("errorBox");
  const confirmationBox = document.getElementById("confirmationBox");
  const placeholderBox = document.getElementById("placeholderBox");

  form.addEventListener("submit", (event) => {
    // 1. Prevent default page reload on submit
    event.preventDefault();

    // Reset feedback visibility
    errorBox.hidden = true;
    errorBox.textContent = "";

    // 2. Read values from form input fields
    const fullName = document.getElementById("fullName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const equipmentType = document.getElementById("equipmentType").value;
    const startDateVal = document.getElementById("startDate").value;
    const borrowDays = parseInt(document.getElementById("borrowDays").value, 10);

    // Standard HTML field validation check
    if (!fullName || !studentId || !equipmentType || !startDateVal || isNaN(borrowDays)) {
      showError("Please complete all required form fields before submitting.");
      return;
    }

    // 3. Project-Specific Validation Rule:
    // Rule A: Max loan period is 5 days.
    // Rule B: Start date cannot be in the past.
    const selectedDate = new Date(startDateVal);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showError("Reservation start date cannot be in the past. Please choose today or a future date.");
      return;
    }

    if (borrowDays < 1 || borrowDays > 5) {
      showError("Borrow duration must be between 1 and 5 days. For longer loans, contact the department head.");
      return;
    }

    // 4. If all validations pass: Display Confirmation Summary
    displayConfirmation({
      fullName,
      equipmentType,
      startDateVal,
      borrowDays
    });
  });

  function showError(message) {
    confirmationBox.hidden = true;
    placeholderBox.hidden = true;
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  function displayConfirmation(data) {
    errorBox.hidden = true;
    placeholderBox.hidden = true;

    // Fill output elements with user-entered data
    document.getElementById("summaryName").textContent = data.fullName;
    document.getElementById("summaryItem").textContent = data.equipmentType;
    document.getElementById("summaryDate").textContent = data.startDateVal;
    document.getElementById("summaryDuration").textContent = data.borrowDays;
    
    // Generate random reference code
    const refCode = "RES-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("summaryRef").textContent = refCode;

    confirmationBox.hidden = false;
  }
});