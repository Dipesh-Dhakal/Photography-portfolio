document.addEventListener("DOMContentLoaded", function(){

    const bookingForm = document.getElementById("bookingForm");

    if(bookingForm){
        bookingForm.addEventListener("submit", function(e){
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let date = document.getElementById("date").value;

            if(name === "" || email === "" || date === ""){
                alert("Please fill all fields!");
            } else {
                alert("Booking Successful!");
                bookingForm.reset();
            }
        });
    }
    // Auto close navbar on mobile after clicking link
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("navbarNav");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
            new bootstrap.Collapse(navbarCollapse).toggle();
        }
    });
});


});
