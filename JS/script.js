const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-navigation');

function setNavigation(open) {
  if (!primaryNav || !navToggle) return;

  primaryNav.classList.toggle('is-open', open);
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle?.addEventListener('click', () => {
  setNavigation(!primaryNav.classList.contains('is-open'));
});

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      setNavigation(false);
    }
  });
});

const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const track = carousel.querySelector('[data-carousel-track]');
  const slides = Array.from(carousel.querySelectorAll('[data-slide]'));
  const dots = Array.from(carousel.querySelectorAll('[data-carousel-dot]'));
  const previousButton = carousel.querySelector('[data-carousel-prev]');
  const nextButton = carousel.querySelector('[data-carousel-next]');
  const slideCount = slides.length;
  let currentIndex = 0;
  let autoplayTimer;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === currentIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === currentIndex);
      dot.setAttribute('aria-current', index === currentIndex ? 'true' : 'false');
    });
  }

  function goToSlide(index) {
    currentIndex = (index + slideCount) % slideCount;
    updateCarousel();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => goToSlide(currentIndex + 1), 6000);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
    }
  }

  previousButton?.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextButton?.addEventListener('click', () => goToSlide(currentIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', startAutoplay);

  updateCarousel();
  startAutoplay();
}

const bookingModal = document.getElementById('bookingModal');

if (bookingModal) {
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingSubmit = document.getElementById('bookingSubmit');
  const selectedPackage = document.getElementById('selectedPackage');
  const destinationSelect = document.getElementById('destination');

  function openBookingModal(button) {
    selectedPackage.textContent = button.dataset.package || 'Custom Trip';

    if (destinationSelect && button.dataset.destination) {
      destinationSelect.value = button.dataset.destination;
    }

    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    bookingSubmit.disabled = false;
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    bookingForm.querySelector('input')?.focus();
  }

  function closeBookingModal() {
    bookingForm.reset();
    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    bookingSubmit.disabled = false;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach((button) => {
    button.addEventListener('click', () => openBookingModal(button));
  });

  bookingModal.querySelectorAll('[data-close-booking]').forEach((element) => {
    element.addEventListener('click', closeBookingModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && bookingModal.classList.contains('is-open')) {
      closeBookingModal();
    }
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
    bookingSubmit.disabled = true;
    bookingSuccess.querySelector('.btn')?.focus();
  });
}

const bookingPageForm = document.getElementById('bookingPageForm');

if (bookingPageForm) {
  const bookingPageSuccess = document.getElementById('bookingPageSuccess');
  const bookingPageSubmit = document.getElementById('bookingPageSubmit');
  const bookingPageReset = document.getElementById('bookingPageReset');

  function showBookingSuccess() {
    bookingPageForm.hidden = true;
    bookingPageSuccess.hidden = false;
    bookingPageSubmit.disabled = true;
    bookingPageReset?.focus();
  }

  function resetBookingPage() {
    bookingPageForm.reset();
    bookingPageForm.hidden = false;
    bookingPageSuccess.hidden = true;
    bookingPageSubmit.disabled = false;
    bookingPageForm.querySelector('input')?.focus();
  }

  bookingPageForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showBookingSuccess();
  });

  bookingPageReset?.addEventListener('click', resetBookingPage);
}

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  const loginSwitch = document.getElementById('loginSwitch');
  const loginSuccess = document.getElementById('loginSuccess');

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loginForm.hidden = true;
    loginSwitch.hidden = true;
    loginSuccess.hidden = false;
    loginSuccess.querySelector('.btn')?.focus();
  });
}

const signUpForm = document.getElementById('signUpForm');

if (signUpForm) {
  const signUpPassword = document.getElementById('signUpPassword');
  const signUpConfirmPassword = document.getElementById('signUpConfirmPassword');
  const signUpError = document.getElementById('signUpError');
  const signUpSwitch = document.getElementById('signUpSwitch');
  const signUpSuccess = document.getElementById('signUpSuccess');

  function clearSignUpError() {
    signUpError.hidden = true;
    signUpConfirmPassword.removeAttribute('aria-invalid');
  }

  signUpPassword?.addEventListener('input', clearSignUpError);
  signUpConfirmPassword?.addEventListener('input', clearSignUpError);

  signUpForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (signUpPassword.value !== signUpConfirmPassword.value) {
      signUpError.hidden = false;
      signUpConfirmPassword.setAttribute('aria-invalid', 'true');
      signUpConfirmPassword.focus();
      return;
    }

    clearSignUpError();
    signUpForm.hidden = true;
    signUpSwitch.hidden = true;
    signUpSuccess.hidden = false;
    signUpSuccess.querySelector('.btn')?.focus();
  });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const contactSuccess = document.getElementById('contactSuccess');
  const contactSubmit = document.getElementById('contactSubmit');
  const contactReset = document.getElementById('contactReset');

  function showContactSuccess() {
    contactForm.hidden = true;
    contactSuccess.hidden = false;
    contactSubmit.disabled = true;
    contactReset?.focus();
  }

  function resetContactForm() {
    contactForm.reset();
    contactForm.hidden = false;
    contactSuccess.hidden = true;
    contactSubmit.disabled = false;
    contactForm.querySelector('input')?.focus();
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    showContactSuccess();
  });

  contactReset?.addEventListener('click', resetContactForm);
}

const testimonialCarousel = document.querySelector('[data-testimonial-carousel]');

if (testimonialCarousel) {
  const testimonialItems = Array.from(testimonialCarousel.querySelectorAll('.carousel-item'));
  const testimonialIndicators = Array.from(testimonialCarousel.querySelectorAll('.carousel-indicators [data-bs-slide-to]'));
  const testimonialCount = testimonialItems.length;
  let testimonialIndex = 0;
  let testimonialTimer;

  function updateTestimonials() {
    testimonialItems.forEach((item, index) => {
      item.classList.toggle('active', index === testimonialIndex);
    });

    testimonialIndicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === testimonialIndex);
      indicator.setAttribute('aria-current', index === testimonialIndex ? 'true' : 'false');
    });
  }

  function goToTestimonial(index) {
    testimonialIndex = (index + testimonialCount) % testimonialCount;
    updateTestimonials();
  }

  function startTestimonialAutoplay() {
    stopTestimonialAutoplay();
    testimonialTimer = window.setInterval(() => goToTestimonial(testimonialIndex + 1), 6000);
  }

  function stopTestimonialAutoplay() {
    if (testimonialTimer) {
      window.clearInterval(testimonialTimer);
    }
  }

  testimonialIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToTestimonial(index));
  });

  testimonialCarousel.addEventListener('mouseenter', stopTestimonialAutoplay);
  testimonialCarousel.addEventListener('mouseleave', startTestimonialAutoplay);
  testimonialCarousel.addEventListener('focusin', stopTestimonialAutoplay);
  testimonialCarousel.addEventListener('focusout', startTestimonialAutoplay);

  updateTestimonials();
  startTestimonialAutoplay();
}

const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
  const newsletterSubmit = document.getElementById('newsletterSubmit');
  const newsletterMessage = document.getElementById('newsletterMessage');

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = String(new FormData(newsletterForm).get('email') || '').trim();

    if (!email) {
      newsletterMessage.textContent = 'Please enter a valid email address.';
      newsletterMessage.hidden = false;
      newsletterForm.querySelector('input')?.focus();
      return;
    }

    newsletterMessage.textContent = 'Thanks for subscribing! Check your inbox for travel inspiration.';
    newsletterMessage.hidden = false;
    newsletterSubmit.disabled = true;
    newsletterSubmit.textContent = 'Subscribed';
    newsletterForm.reset();
  });
}
