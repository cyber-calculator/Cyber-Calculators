window.onload = () => {
  setTimeout(() => {
    const splash = document.getElementById("splash");
    const app = document.getElementById("app");

    // fade out effect
    splash.style.transition = "opacity 0.5s ease";
    splash.style.opacity = 0;

    setTimeout(() => {
      splash.style.display = "none";
      app.classList.remove("hidden");
    }, 500); // fade duration
  }, 2500); // splash display time
};
