const KEY = "survey-draft";
const form = document.querySelector("form");
const note = document.querySelector("#note");

const answers = () => Object.fromEntries(new FormData(form));

try {
  for (const [name, value] of Object.entries(JSON.parse(localStorage.getItem(KEY)) ?? {})) {
    const field = form.elements[name];
    if (field) field.value = value;
  }
} catch {
  // an unreadable draft is ignored
}

form.addEventListener("input", () => localStorage.setItem(KEY, JSON.stringify(answers())));

form.addEventListener("reset", () => {
  localStorage.removeItem(KEY);
  note.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(answers(), null, 2)], { type: "application/json" }));
  link.download = "survey-answers.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  note.textContent = "Your answers were saved as a file. Nothing was sent anywhere.";
});
