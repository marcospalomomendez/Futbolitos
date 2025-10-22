    const tabs = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
      tab.addEventListener("click", e => {
        e.preventDefault();
        sections.forEach(s => s.classList.remove("active"));
        const target = document.querySelector(tab.getAttribute("href"));
        target.classList.add("active");
      });
    });