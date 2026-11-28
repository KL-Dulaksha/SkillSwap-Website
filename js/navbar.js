// SkillSwap Mobile Navigation Menu

const mobileMenuBtn = document.getElementById('btn-mobile-menu');
const mobileNavDialog = document.getElementById('mobile-nav-dialog');
const closeNavBtn = document.getElementById('btn-close-menu');

if (mobileMenuBtn && mobileNavDialog) {
  // Open mobile menu
  mobileMenuBtn.addEventListener('click', () => {
    mobileNavDialog.showModal();
  });

  // Close mobile menu with close button
  if (closeNavBtn) {
    closeNavBtn.addEventListener('click', () => {
      mobileNavDialog.close();
    });
  }

  // Close when clicking outside the menu box
  mobileNavDialog.addEventListener('click', (event) => {
    const rect = mobileNavDialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      mobileNavDialog.close();
    }
  });
}
