(function () {
  'use strict';

  // ----- Header scroll & mobile menu -----
  var header = document.getElementById('header');
  var menuToggle = document.getElementById('menuToggle');
  var navMobile = document.getElementById('navMobile');

  if (header) {
    function onScroll() {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('open');
      navMobile.classList.toggle('open');
      document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
    });

    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Active nav link by current page -----
  var pathname = window.location.pathname || '';
  var currentPath = pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .nav-mobile a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0];
    if (href === '' || href === '/') href = 'index.html';
    var isActive = currentPath === href;
    if (isActive) a.classList.add('active');
    else a.classList.remove('active');
  });

  // ----- Scroll reveal -----
  var revealEls = document.querySelectorAll('.reveal');
  var observerOptions = { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.1 };

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ----- Floating form -----
  var overlay = document.getElementById('floatingFormOverlay');
  var formEl = document.getElementById('floatingForm');
  var openButtons = document.querySelectorAll('[data-open-floating-form]');

  function openFloatingForm() {
    if (overlay) overlay.classList.add('open');
    if (formEl) formEl.classList.add('open');
  }

  function closeFloatingForm() {
    if (overlay) overlay.classList.remove('open');
    if (formEl) formEl.classList.remove('open');
  }

  openButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openFloatingForm();
    });
  });

  if (overlay) overlay.addEventListener('click', closeFloatingForm);

  // ----- Success modal (вместо alert) -----
  var successOverlay = document.getElementById('successModalOverlay');
  var successModalMessage = document.getElementById('successModalMessage');
  var successModalBtn = document.getElementById('successModalBtn');

  function showSuccessModal(message) {
    if (!successOverlay || !successModalMessage) return;
    successModalMessage.textContent = message;
    successOverlay.classList.add('open');
  }

  function closeSuccessModal() {
    if (successOverlay) successOverlay.classList.remove('open');
  }

  if (successModalBtn) successModalBtn.addEventListener('click', closeSuccessModal);
  if (successOverlay) successOverlay.addEventListener('click', function (e) {
    if (e.target === successOverlay) closeSuccessModal();
  });

  var floatingFormSubmit = document.getElementById('floatingFormEl');
  if (floatingFormSubmit) {
    floatingFormSubmit.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('floatName').value;
      var phone = document.getElementById('floatPhone').value;
      console.log('Floating form submit:', { name: name, phone: phone });
      closeFloatingForm();
      floatingFormSubmit.reset();
      showSuccessModal('Мы свяжемся с вами в ближайшее время.');
    });
  }

  // ----- Hero form -----
  var heroForm = document.getElementById('heroForm');
  if (heroForm) {
    heroForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = heroForm.querySelector('input[name="email"]').value;
      console.log('Hero email:', email);
      showSuccessModal('Проверьте почту — мы отправили вам консультацию.');
    });
  }
})();
