

function showSection(id) {
  // Select all sections with the class 'content'
  const sections = document.querySelectorAll('.content');

  // Remove 'active' class from all sections
  sections.forEach(section => section.classList.remove('active'));

  // Add 'active' class to the clicked section
  document.getElementById(id).classList.add('active');

  // Smoothly scroll to the top of the page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
