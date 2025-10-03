// Sample course data
const courses = [
    { id: 1, title: "Introduction to JavaScript", description: "Learn the basics of JavaScript, including variables, loops, and functions.", completed: false },
    { id: 2, title: "HTML & CSS Fundamentals", description: "Understand HTML structure and CSS styling to create beautiful web pages.", completed: false },
    { id: 3, title: "Basic Web Development", description: "Combine HTML, CSS, and JavaScript to build interactive web applications.", completed: false }
];

const coursesContainer = document.querySelector(".courses");
const courseDetail = document.getElementById("course-detail");
const courseListSection = document.getElementById("course-list");

const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const completeBtn = document.getElementById("complete-btn");
const backBtn = document.getElementById("back-btn");

let currentCourse = null;

// Function to display courses
function showCourses() {
    coursesContainer.innerHTML = "";
    courses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `<h3>${course.title}</h3>
                          <p>${course.completed ? "✅ Completed" : "❌ Not Completed"}</p>`;
        card.addEventListener("click", () => showCourseDetail(course.id));
        coursesContainer.appendChild(card);
    });
}

// Function to display course details
function showCourseDetail(courseId) {
    currentCourse = courses.find(c => c.id === courseId);
    courseTitle.textContent = currentCourse.title;
    courseDescription.textContent = currentCourse.description;
    courseListSection.classList.add("hidden");
    courseDetail.classList.remove("hidden");
    completeBtn.textContent = currentCourse.completed ? "Completed" : "Mark as Completed";
    completeBtn.disabled = currentCourse.completed;
}

// Mark course as completed
completeBtn.addEventListener("click", () => {
    if (currentCourse) {
        currentCourse.completed = true;
        completeBtn.textContent = "Completed";
        completeBtn.disabled = true;
        showCourses();
    }
});

// Back button
backBtn.addEventListener("click", () => {
    courseDetail.classList.add("hidden");
    courseListSection.classList.remove("hidden");
});

showCourses();
