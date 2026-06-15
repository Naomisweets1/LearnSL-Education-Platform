document.addEventListener("DOMContentLoaded", function () {

    const registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Account created successfully!");
            registrationForm.reset();
        });
    }

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Message sent successfully!");
            contactForm.reset();
        });
    }

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Login successful!");
            loginForm.reset();
        });
    }

    const searchBox = document.getElementById("courseSearch");
    const courseCards = document.querySelectorAll(".pro-course-card");

    if (searchBox) {
        searchBox.addEventListener("keyup", function () {

            const searchText = searchBox.value.toLowerCase();

            courseCards.forEach(function (card) {

                const courseName = card.innerText.toLowerCase();

                if (courseName.includes(searchText)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            });

        });
    }

});

function toggleCourse(id){

    const details = document.getElementById(id);

    if(details.style.display === "block"){
        details.style.display = "none";
    }else{
        details.style.display = "block";
    }

}