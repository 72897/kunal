const STORAGE_KEY = "tasks";
const form = document.querySelector("form");
const input = document.querySelector("#input");
const list = document.querySelector("#list-container");
const left = document.querySelector("#left");
const filters = document.querySelector("#filters");
const clear = document.querySelector("#clear");
const undo = document.querySelector("#undo");
const find = document.querySelector("#find");
const copy = document.querySelector("#copy");
let beforeDelete = null;
let filter = "all";

function readTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(tasks) ? tasks : [];
  } catch {
    return [];
  }
}

let tasks = readTasks();

function save(next) {
  tasks = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  undo.hidden = true;
  draw();
}

// The button stays until the next change, so an old list never overwrites newer work
function removeTasks(keep) {
  const old = tasks;
  save(tasks.filter(keep));
  beforeDelete = old;
  undo.hidden = false;
}

const update = (id, change) => save(tasks.map((task) => (task.id === id ? { ...task, ...change } : task)));

function taskRow(task) {
  const row = document.createElement("li");
  row.className = "item";

  const done = document.createElement("input");
  done.type = "checkbox";
  done.checked = Boolean(task.done);
  done.setAttribute("aria-label", `Finished: ${task.title}`);
  done.addEventListener("change", () => update(task.id, { done: done.checked }));

  // The title is an input, so a task can be corrected in place
  const title = document.createElement("input");
  title.value = task.title;
  title.maxLength = 200;
  title.setAttribute("aria-label", "Task");
  title.className = task.done ? "title done" : "title";
  title.addEventListener("change", () => update(task.id, { title: title.value.trim() || task.title }));

  const remove = document.createElement("button");
  remove.textContent = "X";
  remove.className = "delete";
  remove.setAttribute("aria-label", `Delete ${task.title}`);
  remove.addEventListener("click", () => removeTasks((other) => other.id !== task.id));

  row.append(done, title, remove);
  return row;
}

function draw() {
  const text = find.value.trim().toLowerCase();
  const shown = tasks.filter(
    (task) => (filter === "all" || Boolean(task.done) === (filter === "done")) && task.title.toLowerCase().includes(text)
  );
  // The sort keeps the order of equal tasks, so only finished ones move
  shown.sort((a, b) => Number(Boolean(a.done)) - Number(Boolean(b.done)));
  list.replaceChildren(...shown.map(taskRow));
  left.textContent = `${tasks.filter((task) => !task.done).length} of ${tasks.length} tasks left`;
  clear.hidden = !tasks.some((task) => task.done);
  copy.hidden = tasks.every((task) => task.done);
  for (const button of filters.children) button.setAttribute("aria-pressed", button.value === filter);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  save([{ id: Date.now(), title, done: false }, ...tasks]);
  input.value = "";
});

find.addEventListener("input", draw);

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(tasks.filter((task) => !task.done).map((task) => `- ${task.title}`).join("\n"));
    copy.textContent = "Copied";
  } catch {
    copy.textContent = "Copying was not allowed";
  }
  setTimeout(() => (copy.textContent = "Copy open tasks"), 2000);
});

filters.addEventListener("click", (event) => {
  if (!event.target.value) return;
  filter = event.target.value;
  draw();
});

clear.addEventListener("click", () => removeTasks((task) => !task.done));
undo.addEventListener("click", () => save(beforeDelete));

// Another tab changed the list
window.addEventListener("storage", () => {
  tasks = readTasks();
  undo.hidden = true;
  draw();
});

draw();
