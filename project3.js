const KEY = "survey-draft";
const form = document.querySelector("form");
const note = document.querySelector("#note");
const next = document.querySelector("#next");

next.addEventListener("click", () => {
  const field = [...form.elements].find((item) => item.name === next.dataset.name);
  field?.scrollIntoView({ block: "center" });
  field?.focus({ preventScroll: true });
});

const answers = () => Object.fromEntries(new FormData(form));

try {
  for (const [name, value] of Object.entries(JSON.parse(localStorage.getItem(KEY)) ?? {})) {
    const field = form.elements[name];
    if (field) field.value = value;
  }
} catch {
  // an unreadable draft is ignored
}

// Radio buttons with the same name are one question
function showProgress() {
  const names = new Set([...form.elements].map((field) => field.name).filter(Boolean));
  const given = answers();
  const open = [...names].filter((name) => !given[name]?.trim());
  const done = names.size - open.length;
  next.hidden = open.length === 0;
  next.dataset.name = open[0] ?? "";
  document.querySelector("#progress").textContent = `${done} of ${names.size} questions answered`;
}
showProgress();
if (localStorage.getItem(KEY)) note.textContent = "Your earlier answers were filled in again. Use Clear form to start over.";

form.addEventListener("input", () => {
  localStorage.setItem(KEY, JSON.stringify(answers()));
  showProgress();
});

form.addEventListener("reset", () => {
  localStorage.removeItem(KEY);
  note.textContent = "";
  setTimeout(showProgress); // the fields are only empty after this event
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
