
// Welcome notification
window.addEventListener("load", function () {
    alert("Welcome to Mira's Personal Website!");

    // Display current time
    showClock();

    // Update clock every second
    setInterval(showClock, 1000);
});

// Digital clock function
function showClock() {
    const clock = document.getElementById("digital-clock");

    if (clock) {
        const now = new Date();

        clock.textContent = now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }
}

// Greeting based on time
function showGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    alert(greeting + " Thank you for visiting my website!");
}
