document.addEventListener("DOMContentLoaded", function () {
    const coursesLink = document.getElementById("viewCoursesLink");
    const coursesList = document.getElementById("educationCourses");

    if (!coursesLink || !coursesList) return;

    coursesLink.setAttribute("aria-expanded", "false");
    coursesLink.setAttribute("aria-controls", "educationCourses");

    coursesLink.addEventListener("click", function (event) {
        event.preventDefault();

        const isOpen = coursesList.classList.toggle("show");

        coursesLink.textContent = "Courses";
        coursesLink.setAttribute("aria-expanded", String(isOpen));
    });
});

