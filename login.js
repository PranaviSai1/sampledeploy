(() => {
  const THEME_KEY = "portfolio_theme";
  const SESSION_KEY = "student_portal_session";
  const REMEMBERED_EMAIL_KEY = "student_portal_email";

  const DEMO_EMAIL = "student@university.edu";
  const DEMO_PASS = "Study2026!";

  const SUN_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  const MOON_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  const EYE_OPEN_SVG =
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
  const EYE_CLOSED_SVG =
    '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line>';

  // Theme sync
  const themeToggle = document.getElementById("themeToggle");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    localStorage.setItem(THEME_KEY, theme);
  };
  const savedTheme =
    localStorage.getItem(THEME_KEY) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(savedTheme);
  themeToggle?.addEventListener("click", () => {
    applyTheme(
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"
    );
  });

  // Elements
  const loginView = document.getElementById("loginView");
  const signedInView = document.getElementById("signedInView");
  const signedInEmail = document.getElementById("signedInEmail");
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const rememberMe = document.getElementById("rememberMe");
  const authAlert = document.getElementById("authAlert");
  const submitBtn = document.getElementById("submitBtn");
  const submitLabel = document.getElementById("submitLabel");
  const togglePasswordBtn = document.getElementById("togglePasswordBtn");
  const eyeIcon = document.getElementById("eyeIcon");
  const fillDemoBtn = document.getElementById("fillDemoBtn");
  const forgotBtn = document.getElementById("forgotBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  const setError = (field, message) => {
    const el = loginForm.querySelector(`[data-error="${field}"]`);
    if (el) el.textContent = message;
  };

  const renderSession = (email) => {
    if (email) {
      signedInEmail.textContent = email;
      loginView.classList.add("hidden");
      signedInView.classList.remove("hidden");
    } else {
      loginView.classList.remove("hidden");
      signedInView.classList.add("hidden");
    }
  };

  // Restore remembered email or existing session
  const remembered = localStorage.getItem(REMEMBERED_EMAIL_KEY);
  if (remembered) {
    emailInput.value = remembered;
    rememberMe.checked = true;
  }

  const activeSession =
    localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  if (activeSession) {
    renderSession(activeSession);
  }

  // Toggle password visibility
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    eyeIcon.innerHTML = isHidden ? EYE_CLOSED_SVG : EYE_OPEN_SVG;
  });

  // Fill demo credentials
  fillDemoBtn.addEventListener("click", () => {
    emailInput.value = DEMO_EMAIL;
    passwordInput.value = DEMO_PASS;
    setError("email", "");
    setError("password", "");
    authAlert.classList.add("hidden");
    showToast("Demo credentials filled");
  });

  // Forgot password helper
  forgotBtn.addEventListener("click", () => {
    showToast("Use demo password: Study2026!");
  });

  // Submit handler
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    authAlert.classList.add("hidden");

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const emailErr = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ""
      : "Enter a valid student email.";
    const passErr = password.length < 6 ? "Password must be at least 6 characters." : "";

    setError("email", emailErr);
    setError("password", passErr);
    if (emailErr || passErr) return;

    submitBtn.disabled = true;
    submitLabel.innerHTML = '<span class="spinner" aria-hidden="true"></span>';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitLabel.textContent = "Sign In";

      if (email.toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASS) {
        authAlert.textContent =
          "Invalid credentials. Try the demo account below.";
        authAlert.classList.remove("hidden");
        return;
      }

      if (rememberMe.checked) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
        localStorage.setItem(SESSION_KEY, email);
        sessionStorage.removeItem(SESSION_KEY);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
        sessionStorage.setItem(SESSION_KEY, email);
        localStorage.removeItem(SESSION_KEY);
      }

      renderSession(email);
      showToast("Signed in successfully");
    }, 450);
  });

  // Sign out
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    passwordInput.value = "";
    renderSession(null);
    showToast("Signed out");
  });
})();
