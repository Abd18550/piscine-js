import { styles } from "./data.js";

export function pimp() {
  const btn = document.querySelector(".button");
  const currentClasses = [...btn.classList].filter(c => c !== "button");
  const currentIndex = currentClasses.length;

  if (currentIndex < styles.length && !btn.classList.contains("unpimp")) {
    // Adding classes
    btn.classList.add(styles[currentIndex]);
    if (currentIndex + 1 === styles.length) {
      btn.classList.add("unpimp");
    }
  } else {
    // Removing classes in LIFO order
    btn.classList.remove(styles[currentIndex - 1]);
    if (currentIndex === 1) {
      btn.classList.remove("unpimp");
    }
  }
}
