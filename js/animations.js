/* 
 * STACKLY WHOLESALE E-COMMERCE PLATFORM - GSAP 3D SCROLL & ANIMATIONS
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });
  }

  // 3D Parallax Mouse Movement Effect on Hero Section
  const heroSection = document.querySelector('.hero-3d-perspective');
  const floatingCards = document.querySelectorAll('.floating-3d-card');

  if (heroSection && floatingCards.length > 0) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPos = (clientX / innerWidth - 0.5) * 30;
      const yPos = (clientY / innerHeight - 0.5) * 30;

      floatingCards.forEach((card, index) => {
        const factor = (index + 1) * 0.8;
        card.style.transform = `rotateY(${xPos * factor}deg) rotateX(${-yPos * factor}deg) translateZ(${40 * factor}px)`;
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      floatingCards.forEach((card) => {
        card.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
      });
    });
  }

  // GSAP ScrollTrigger 3D Hero Animations (if GSAP available)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('.hero-bg-parallax', {
      scrollTrigger: {
        trigger: '.hero-3d-perspective',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      scale: 1.25,
      y: 100
    });

    gsap.to('.floating-card-1', {
      scrollTrigger: {
        trigger: '.hero-3d-perspective',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      },
      y: -150,
      rotationY: -25,
      scale: 1.1
    });

    gsap.to('.floating-card-2', {
      scrollTrigger: {
        trigger: '.hero-3d-perspective',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -220,
      rotationY: 25,
      scale: 1.15
    });
  }

  // Animated Counter Logic
  const counters = document.querySelectorAll('.counter-val');
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const speed = target / 50;

    const updateCount = () => {
      count += speed;
      if (count < target) {
        counter.innerText = Math.ceil(count);
        setTimeout(updateCount, 30);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    updateCount();
  });
});
