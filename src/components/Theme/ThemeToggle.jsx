import "./ThemeToggle.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      className={`theme-toggle ${theme}`}
      onClick={toggleTheme}
      aria-label="Toggle Theme"
    >
      <div className="toggle-track">

        <FaMoon className="track-icon left" />
        <FaSun className="track-icon right" />

        <motion.div
          className="toggle-thumb"
          animate={{
            x: isDark ? 0 : 38,
            rotate: isDark ? 0 : 180,
            scale: [1, 1.12, 1],
          }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 24,
            mass: 0.8,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={theme}
              initial={{
                opacity: 0,
                scale: 0.5,
                rotate: -90,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.5,
                rotate: 90,
              }}
              transition={{
                duration: 0.18,
              }}
            >
              {isDark ? <FaMoon /> : <FaSun />}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </button>
  );
}