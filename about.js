/* jshint esversion: 6, browser: true */

document.addEventListener("DOMContentLoaded", function(){

    const filterButtons = document.querySelectorAll(".faq-filter");
    const faqItems = document.querySelectorAll("#faqAccordion .accordion-item");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function() {
            const selectedCategory = button.dataset.filter;
            faqItems.forEach(function (item) {
                const itemCategory = item.dataset.category;

                if (selectedCategory === "all" || itemCategory === selectedCategory) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
            filterButtons.forEach(function (filterButton) {
                filterButton.classList.remove("btn-success");
                filterButton.classList.add("btn-outline-success");
            });

            button.classList.remove("btn-outline-success");
            button.classList.add("btn-success");
        });
    });
});