// ── Inject shared footer ──
const footerHTML = `
<footer class="bg-charcoal border-t border-white/10 py-16">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      <div class="lg:col-span-1">
        <div class="mb-4">
          <img src="assets/images/logoabbie.png" alt="Abbie Education" class="h-10 w-auto brightness-0 invert opacity-80" />
        </div>
        <p class="text-slate-light text-sm font-light leading-relaxed mb-6">Specialised academic and career guidance for international curriculum students.</p>
        <p class="text-slate-light text-xs leading-relaxed">714-715, Shilp Epitome,<br/>Rajpath–Sindhu Bhavan Road,<br/>Bodakdev, Ahmedabad – 380054</p>
      </div>
      <div>
        <h4 class="text-xs text-champagne uppercase tracking-widest mb-5">Programmes</h4>
        <ul class="space-y-3">
          <li><a href="ib.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">IB Programme</a></li>
          <li><a href="cambridge.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">Cambridge</a></li>
          <li><a href="career-counselling.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">Career Counselling</a></li>
          <li><a href="pathways.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">Pathways</a></li>
          <li><a href="school-consultants.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">School Consultants</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-xs text-champagne uppercase tracking-widest mb-5">Company</h4>
        <ul class="space-y-3">
          <li><a href="about.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">About Us</a></li>
          <li><a href="blog.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">Blog</a></li>
          <li><a href="contact.html" class="text-slate-light text-sm font-light hover:text-champagne transition-colors duration-300">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-xs text-champagne uppercase tracking-widest mb-5">Connect</h4>
        <ul class="space-y-3">
          <li class="text-slate-light text-sm font-light">+91 9913609395</li>
          <li class="text-slate-light text-sm font-light">+91 8980860605</li>
          <li class="text-slate-light text-sm font-light">info@abbieeducation.world</li>
        </ul>
        <div class="flex gap-4 mt-6">
          <a href="#" class="text-slate-light hover:text-champagne transition-colors" aria-label="Instagram">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" class="text-slate-light hover:text-champagne transition-colors" aria-label="Facebook">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </a>
          <a href="#" class="text-slate-light hover:text-champagne transition-colors" aria-label="YouTube">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-slate-light text-xs">© 2026 Abbie Education. All rights reserved.</p>
      <p class="text-slate-light text-xs">Ahmedabad, India · abbieeducation.world</p>
    </div>
  </div>
</footer>
`;

const footerEl = document.getElementById('site-footer');
if (footerEl) footerEl.innerHTML = footerHTML;

// ── Scroll reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── Nav shadow on scroll ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── Smooth anchor scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
