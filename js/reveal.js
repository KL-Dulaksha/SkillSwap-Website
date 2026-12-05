//select elements to reveal and add the reveal class to them

const revealItems = document.querySelectorAll('.floating-middle, .explore-text, .explore, .featured-container h2, .featured-text, .featured-card, .journey-container');

revealItems.forEach(item => {
    item.classList.add('reveal');
});

//create an intersection observer to reveal the elements when they come into view

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.05
});

revealItems.forEach(item => {
    observer.observe(item);
});

//fix mid scroll refresh browser issue where elements are not revealed until the user scrolls again

requestAnimationFrame(() => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      item.classList.add('show');
      observer.unobserve(item);
    }
  });
});