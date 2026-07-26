export function initGreeting(preloader, wordEl) {
  if (!preloader || !wordEl) return;

  function isReload() {
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav) return nav.type === "reload";
      return performance.navigation && performance.navigation.type === 1;
    } catch {
      return false;
    }
  }

  const alreadyVisited =
    sessionStorage.getItem("karthi_intro_seen") === "1";

  if (alreadyVisited && !isReload()) {
    preloader.remove();
    return;
  }

  sessionStorage.setItem("karthi_intro_seen", "1");

  const greetings = [
    "Hello",
    "வணக்கம்",
    "नमस्ते",
    "Bonjour",
    "Hola",
    "こんにちは",
    "안녕하세요",
    "你好",
    "Ciao",
    "Hello",
  ];

  let i = 0;
  let done = false;

  document.body.classList.add("is-loading");

  function finish() {
    if (done) return;

    done = true;

    preloader.classList.add("hide");
    document.body.classList.remove("is-loading");

    setTimeout(() => {
      preloader.remove();
    }, 900);
  }

  function showNext() {
    if (done) return;

    if (i >= greetings.length - 1) {
      setTimeout(finish, 1100);
      return;
    }

    setTimeout(() => {
      i++;

      wordEl.style.animation = "none";
      void wordEl.offsetWidth;

      wordEl.textContent = greetings[i];
      wordEl.style.animation =
        "apple-hello 1.3s cubic-bezier(.6,0,.2,1) forwards";

      showNext();
    }, 520);
  }

  showNext();

  const timer = setTimeout(finish, 7000);

  return () => {
    clearTimeout(timer);
    document.body.classList.remove("is-loading");
  };
}