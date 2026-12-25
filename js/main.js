/* ============================================================
   Qualitrim — site behaviour
   EDIT CONTACT DETAILS + FORM ENDPOINT in the SITE object below.
   These power the quote page's demo fallback and validation.
   (Contact details shown in the HTML are edited directly in the
   HTML files; this SITE object only drives the form's behaviour.)
   ============================================================ */

const SITE = {
  email: "hello@qualitrim.example", // PLACEHOLDER
  // PLACEHOLDER — paste a Formspree ("https://formspree.io/f/xxxx") or
  // Netlify form endpoint. Empty = form shows a demo confirmation only.
  quoteFormEndpoint: "",
};

/* ---- mobile nav ---- */
(function nav() {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("nav-mobile");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const open = menu.hasAttribute("hidden");
    if (open) menu.removeAttribute("hidden");
    else menu.setAttribute("hidden", "");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
})();

/* ---- reveal on scroll + drawn rules ---- */
(function reveal() {
  const els = document.querySelectorAll(".reveal, .rule-draw, .draw-rule");
  if (!els.length || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
})();

/* ---- project filter (projects page only) ---- */
(function filter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const empty = document.getElementById("empty");
  if (!buttons.length) return;

  function apply(value) {
    let shown = 0;
    cards.forEach((card) => {
      const match = value === "All" || card.dataset.category === value;
      card.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      apply(btn.dataset.filter || "All");
    });
  });
})();

/* ---- quote form (quote page only) ---- */
(function quoteForm() {
  const form = document.getElementById("quote-form");
  if (!form) return;
  const success = document.getElementById("quote-success");
  const errorBox = document.getElementById("quote-error");
  const btn = form.querySelector('button[type="submit"]');
  const label = form.querySelector(".btn-label");
  const spinner = form.querySelector(".spinner");
  const hasEndpoint = SITE.quoteFormEndpoint.trim().length > 0;

  // If an endpoint is configured, wire the form to post there and
  // hide the setup note.
  if (hasEndpoint) {
    form.setAttribute("action", SITE.quoteFormEndpoint);
    document.getElementById("setup-note")?.setAttribute("hidden", "");
  }

  function setError(name, show) {
    const el = form.querySelector(`.err[data-for="${name}"]`);
    const fld = form.querySelector(`[name="${name}"]`);
    if (el) el.hidden = !show;
    if (fld) fld.setAttribute("aria-invalid", show ? "true" : "false");
  }
  function validate() {
    let ok = true;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const details = form.elements.details.value.trim();
    setError("name", !name); if (!name) ok = false;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setError("email", !emailOk); if (!emailOk) ok = false;
    setError("details", !details); if (!details) ok = false;
    return ok;
  }
  function loading(on) {
    btn.disabled = on;
    spinner?.classList.toggle("hidden", !on);
    if (label) label.textContent = on ? "Sending\u2026" : "Send request";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    if (!validate()) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if (!hasEndpoint) {
      const note = document.getElementById("success-note");
      if (note)
        note.innerHTML =
          "This is a demo confirmation \u2014 no form endpoint is configured yet, so nothing was sent. Add one in <code>js/main.js</code> (SITE.quoteFormEndpoint) to receive real submissions.";
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    loading(true);
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("bad status");
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      errorBox.hidden = false;
    } finally {
      loading(false);
    }
  });

  ["name", "email", "details"].forEach((n) => {
    form.querySelector(`[name="${n}"]`)?.addEventListener("input", () => setError(n, false));
  });
})();
