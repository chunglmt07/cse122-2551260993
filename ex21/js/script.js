document.addEventListener('DOMContentLoaded', () => {
  const menuLinks = document.querySelectorAll('.menu a');
  menuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      menuLinks.forEach((item) => {
        item.classList.remove('active');
        item.removeAttribute('aria-current');
      });
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    });
  });

  const subMenuLinks = document.querySelectorAll('.menu-con a');
  subMenuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      subMenuLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
});
