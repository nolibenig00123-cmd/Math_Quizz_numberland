// Wait for the page to load
document.addEventListener('DOMContentLoaded', () => {
    console.log("Welcome to Number Land! The quest has begun.");

    // Select all lesson buttons
    const lessonButtons = document.querySelectorAll('.lesson-button');

    // Add a fun interaction when clicking a world
    lessonButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const worldName = e.target.parentElement.querySelector('h3').innerText;
            alert(`Traveling to ${worldName}... Get ready for a math adventure!`);
        });
    });
});