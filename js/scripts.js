/*!
 * Adaptation du script Start Bootstrap - Grayscale v7.0.6 (licence MIT)
 * Gestion du rétrécissement de la barre de navigation et du menu mobile.
 */
window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.querySelector('#mainNav');

    const navbarShrink = () => {
        if (!mainNav) {
            return;
        }
        if (window.scrollY === 0) {
            mainNav.classList.remove('navbar-shrink');
        } else {
            mainNav.classList.add('navbar-shrink');
        }
    };

    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    // Ferme le menu mobile après clic sur un lien simple (hors ouverture du menu déroulant)
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navLinks = document.querySelectorAll('#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item');
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });
});
