(function () {
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  // Light / dark
  var themeButton = document.getElementById("theme");
  function setTheme(name) {
    document.body.classList.toggle("dark", name === "dark");
    themeButton.textContent = name === "dark" ? "Light" : "Dark";
    save("theme", name);
  }
  setTheme(load("theme") === "dark" ? "dark" : "light");
  themeButton.addEventListener("click", function () {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });

  // English / French
  var langButton = document.getElementById("lang");
  function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    langButton.textContent = lang === "fr" ? "EN" : "FR";
    save("lang", lang);
  }
  setLang(load("lang") === "fr" ? "fr" : "en");
  langButton.addEventListener("click", function () {
    setLang(document.documentElement.lang === "fr" ? "en" : "fr");
  });

  // Open the paper named in the address (research.html#health)
  function openTarget() {
    var el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView(); }
  }
  openTarget();
  window.addEventListener("hashchange", openTarget);

  document.getElementById("year").textContent = new Date().getFullYear();
})();
