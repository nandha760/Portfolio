import { useEffect, useRef, useState } from "react";
import "./Intro.css";

const greetings = [
  "Hello",
  "வணக்கம்",
  "नमस्ते",
  "Bonjour",
  "Hola",
  "こんにちは",
  "안녕하세요",
  "你好",
];

export default function Intro({ onComplete }) {
  const wordRef = useRef(null);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let greetingIndex = 0;
    let finished = false;
    let greetingTimer;
    let finishTimer;

    document.body.classList.add("is-loading");

    const showGreeting = () => {
      if (finished) return;

      const word = wordRef.current;
      if (!word) return;

      word.style.animation = "none";
      void word.offsetWidth;

      word.textContent = greetings[greetingIndex];

      word.style.animation =
        "apple-hello 1.3s cubic-bezier(.6,0,.2,1) forwards";

      greetingIndex++;

      if (greetingIndex < greetings.length) {
        greetingTimer = setTimeout(showGreeting, 520);
      } else {
        finishTimer = setTimeout(finishIntro, 1100);
      }
    };

    const finishIntro = () => {
      if (finished) return;

      finished = true;

      setHide(true);

      document.body.classList.remove("is-loading");

      setTimeout(() => {
        if (onComplete) onComplete();
      }, 900);
    };

    showGreeting();

    return () => {
      clearTimeout(greetingTimer);
      clearTimeout(finishTimer);
      document.body.classList.remove("is-loading");
    };
  }, [onComplete]);

  return (
    <div className={`preloader ${hide ? "hide" : ""}`}>
      <div className="preloader-grain"></div>

      <div className="preloader-word" ref={wordRef}>
        Hello
      </div>

      <p className="preloader-mark">&nbsp;Nandha</p>

      <div className="preloader-bar"></div>
    </div>
  );
}