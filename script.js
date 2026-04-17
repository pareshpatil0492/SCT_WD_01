function zoomBox(box) {

    // Remove active class from all boxes
    document.querySelectorAll(".section-box").forEach(b => {
        b.classList.remove("active");
    });

    // Add active class to clicked box
    box.classList.add("active");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("successMsg").textContent = "Message Submitted Successfully!";
    this.reset();
});