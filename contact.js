/* jshint esversion: 6, browser: true */
/* globals bootstrap */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("bookingForm");
    if (!form) return;

    const formStatus = document.getElementById("formStatus");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const queryType = document.getElementById("queryType");
    const experience = document.getElementById("selectedExperience");
    const bookingDate = document.getElementById("bookingDate");
    const message = document.getElementById("message");

    const fields = [
        fullName, email, phone, queryType,
        experience, bookingDate, message
    ];

    // Today's date in the visitor's local timezone.
    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    bookingDate.min = today;


    // 1. CONDITIONAL BOOKING REQUIREMENTS

    function updateBookingRequirements() {

        const isBooking = queryType.value === "Booking";

        experience.required = isBooking;
        bookingDate.required = isBooking;

        const helpText = isBooking ?
            "Required for booking enquiries." :
            "Optional for other enquiries.";

        document.getElementById("experienceHelp").textContent =
            helpText;

        document.getElementById("dateHelp").textContent =
            helpText;
    }


    // 2. FIELD-BY-FIELD VALIDATION

    function validateField(field) {

        const value = field.value.trim();
        let error = "";

        if (field.required && !value) {
            error = "This field is required.";
        }

        else if (field === fullName && value.length < 2) {
            error = "Please enter at least 2 characters.";
        }

        else if (field === email && !field.checkValidity()) {
            error = "Please enter a valid email address.";
        }

        else if (field === phone && value) {

            const digits = value.replace(/\D/g, "").length;

            if (!field.checkValidity() ||
                digits < 7 || digits > 15) {
                error = "Enter a phone number with 7–15 digits.";
            }
        }

        else if (field === bookingDate && value) {

            if (!field.checkValidity() || value < today) {
                error = "Please choose today or a future date.";
            }
        }

        else if (field === message && value.length > 500) {
            error = "The message cannot exceed 500 characters.";
        }

        // Catch any other HTML5 constraint failures.
        if (!error && !field.checkValidity()) {
            error = "Please check this field.";
        }

        const feedback = document.getElementById(
            field.id + "Error"
        );

        if (feedback) {
            feedback.textContent = error;
        }

        field.classList.toggle("is-invalid", Boolean(error));
        field.classList.toggle(
            "is-valid",
            !error && value.length > 0
        );

        field.setAttribute(
            "aria-invalid",
            String(Boolean(error))
        );

        return !error;
    }


    // 3. MESSAGE CHARACTER COUNT

    function updateMessageCount() {
        document.getElementById("messageCount").textContent =
            `${message.value.length} / 500 characters`;
    }


    // 3b. CONFIRMATION MODAL SUMMARY

    const modalEl = document.getElementById("confirmModal");
    const confirmModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const confirmSend = document.getElementById("confirmSend");

    function selectedText(select, fallback) {
        return select.value ?
            select.selectedOptions[0].textContent.trim() :
            fallback;
    }

    function formatDate(value) {
        if (!value) return "Not selected";
        const [y, m, d] = value.split("-").map(Number);
        return new Date(y, m - 1, d).toLocaleDateString("en-IE", {
            weekday: "long", day: "numeric",
            month: "long", year: "numeric"
        });
    }

    function fillSummary() {
        // textContent is used so user input is never parsed as HTML.
        const set = (id, text) =>
            document.getElementById(id).textContent = text;

        set("summaryName", fullName.value.trim());
        set("summaryEmail", email.value.trim());
        set("summaryPhone", phone.value.trim() || "Not provided");
        set("summaryType", selectedText(queryType, "Not selected"));
        set("summaryExperience", selectedText(experience, "Not selected"));
        set("summaryDate", formatDate(bookingDate.value));
        set("summaryMessage", message.value.trim() || "No message");
    }


    // 4. UPDATE FIELDS WHEN USERS EDIT THE FORM

    fields.forEach(field => {

        function handleChange() {

            if (field === queryType) {
                updateBookingRequirements();
            }

            if (field.classList.contains("is-invalid") ||
                field.classList.contains("is-valid")) {
                validateField(field);
            }

            // Recheck conditional fields when enquiry type changes.
            if (field === queryType) {
                [experience, bookingDate].forEach(input => {
                    if (input.classList.contains("is-invalid") ||
                        input.classList.contains("is-valid")) {
                        validateField(input);
                    }
                });
            }

            formStatus.classList.add("d-none");
            updateMessageCount();
        }

        field.addEventListener("input", handleChange);
        field.addEventListener("change", handleChange);
    });


    // 5. PREFILL EXPERIENCE FROM EXPERIENCES PAGE

    // Example:
    // contact.html?experience=hurling-final

    const params = new URLSearchParams(window.location.search);
    const selectedId = params.get("experience");

    if (selectedId) {

        const matchingOption = Array.from(experience.options)
            .find(option => option.value === selectedId);

        if (matchingOption) {
            experience.value = selectedId;
            queryType.value = "Booking";
        }
    }

    updateBookingRequirements();
    updateMessageCount();


    // 6. FORM SUBMISSION

    form.addEventListener("submit", event => {

        event.preventDefault();

        updateBookingRequirements();

        const results = fields.map(validateField);
        const isValid = results.every(Boolean);

        if (!isValid) {

            formStatus.classList.remove("d-none");
            formStatus.className = "alert alert-danger";
            formStatus.setAttribute("role", "alert");

            formStatus.textContent =
                "Please correct the highlighted fields before continuing.";

            const firstInvalid = form.querySelector(".is-invalid");
            if (firstInvalid) firstInvalid.focus();

            return;
        }

        // Valid: show the summary so the user can confirm or go back.
        formStatus.classList.add("d-none");
        fillSummary();
        confirmModal.show();
    });


    // 7. CONFIRM & SEND FROM THE MODAL

    let confirmed = false;

    confirmSend.addEventListener("click", () => {
        confirmed = true;
        confirmModal.hide();
    });

    // Act once the modal has fully closed so focus lands correctly.
    modalEl.addEventListener("hidden.bs.modal", () => {

        if (!confirmed) {
            // "Go Back & Edit" / close / Esc: return to the form.
            fullName.focus();
            return;
        }

        confirmed = false;

        // IMPORTANT:
        // No backend exists, so do not claim an enquiry was sent.

        form.reset();
        fields.forEach(field => {
            field.classList.remove("is-valid", "is-invalid");
            field.removeAttribute("aria-invalid");
        });
        updateBookingRequirements();
        updateMessageCount();

        formStatus.classList.remove("d-none");
        formStatus.className = "alert alert-success";
        formStatus.setAttribute("role", "status");

        formStatus.textContent =
            "Thank you! Your enquiry has been confirmed. " +
            "This is a demonstration only: no enquiry has " +
            "been sent and no booking has been made.";

        formStatus.focus();
    });

});