document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");

  // Hide all sections initially
  sections.forEach(section => {
    section.classList.remove("visible");
  });

  // Show home section by default
  const homeSection = document.querySelector("#home");
  if (homeSection) homeSection.classList.add("visible");

  // Navigation link click handling
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      // Show only the clicked section
      sections.forEach(section => section.classList.remove("visible"));
      targetSection.classList.add("visible");

      // Smooth scroll to the section
      targetSection.scrollIntoView({ behavior: "smooth" });

      // Update active nav link styling
      navLinks.forEach(nav => nav.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Make text-box elements draggable within viewport
  document.querySelectorAll('.text-box').forEach(box => {
    let offsetX, offsetY;
    let isDragging = false;

    // Set initial cursor and position style
    box.style.position = 'absolute';
    box.style.cursor = 'grab';

    box.addEventListener('mousedown', e => {
      if (e.button !== 0) return; // Only left mouse button activates drag

      isDragging = true;
      const rect = box.getBoundingClientRect();

      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;

      box.style.cursor = 'grabbing';

      // Prevent text selection while dragging
      e.preventDefault();
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        box.style.cursor = 'grab';
      }
    });

    document.addEventListener('mousemove', e => {
      if (!isDragging) return;

      let left = e.clientX - offsetX;
      let top = e.clientY - offsetY;

      // Keep box inside viewport boundaries
      const maxLeft = window.innerWidth - box.offsetWidth;
      const maxTop = window.innerHeight - box.offsetHeight;

      if (left < 0) left = 0;
      if (top < 0) top = 0;
      if (left > maxLeft) left = maxLeft;
      if (top > maxTop) top = maxTop;

      box.style.left = left + 'px';
      box.style.top = top + 'px';
    });
  });
});
