const URL_POSTS = "https://jsonplaceholder.typicode.com/posts";
const PAGE_SIZE = 9;
const container = document.querySelector(".container");
const button = document.querySelector("#btn");
const search = document.querySelector("#search");
const sort = document.querySelector("#sort");
const status = document.querySelector("#status");
const pages = document.querySelector("#pages");
let posts = [];
let page = 0;

async function fetchPosts() {
  button.disabled = true;
  status.textContent = "Loading...";
  try {
    const response = await fetch(URL_POSTS, { signal: AbortSignal.timeout(10000) });
    // fetch does not fail on 404 or 500, so the status has to be checked
    if (!response.ok) throw new Error(`The server answered with ${response.status}`);
    posts = await response.json();
    button.textContent = "Fetch again";
    search.hidden = false;
    sort.hidden = false;
    draw();
  } catch (error) {
    status.textContent = error.name === "TimeoutError" ? "The server took too long. Try again." : `Posts could not be loaded: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}

// The comments are only loaded when somebody opens them
function commentsOf(post) {
  const box = document.createElement("details");
  const label = document.createElement("summary");
  label.textContent = "Comments";
  const text = document.createElement("div");
  box.append(label, text);
  box.addEventListener("toggle", async () => {
    if (!box.open || box.dataset.loaded) return;
    text.textContent = "Loading...";
    try {
      const response = await fetch(`${URL_POSTS}/${post.id}/comments`, { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error(response.status);
      const comments = await response.json();
      label.textContent = `Comments (${comments.length})`;
      text.replaceChildren(
        ...comments.map((comment) => {
          const line = document.createElement("p");
          const author = document.createElement("strong");
          author.textContent = `${comment.email}: `;
          line.append(author, comment.body);
          return line;
        })
      );
      box.dataset.loaded = "yes";
    } catch {
      text.textContent = "Comments could not be loaded. Close and open to try again.";
    }
  });
  return box;
}

function card(post) {
  const box = document.createElement("article");
  box.className = "card";
  const title = document.createElement("h2");
  title.textContent = post.title;
  const body = document.createElement("p");
  body.textContent = post.body;
  box.append(title, body, commentsOf(post));
  return box;
}

function draw() {
  const text = search.value.trim().toLowerCase();
  const found = posts.filter((post) => `${post.title} ${post.body}`.toLowerCase().includes(text));
  if (sort.value) found.sort((a, b) => a.title.localeCompare(b.title) * (sort.value === "up" ? 1 : -1));
  const last = Math.max(0, Math.ceil(found.length / PAGE_SIZE) - 1);
  page = Math.min(page, last);
  status.textContent = found.length ? `${found.length} posts, page ${page + 1} of ${last + 1}` : "No post matches your search.";
  container.replaceChildren(...found.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map(card));

  const move = (label, by, disabled) => {
    const link = document.createElement("button");
    link.textContent = label;
    link.disabled = disabled;
    link.addEventListener("click", () => {
      page += by;
      draw();
    });
    return link;
  };
  pages.replaceChildren(move("Previous", -1, page === 0), move("Next", 1, page === last));
}

button.addEventListener("click", fetchPosts);
sort.addEventListener("change", () => {
  page = 0;
  draw();
});
const START = new URLSearchParams(location.search).get("q");
if (START) {
  search.value = START;
  fetchPosts();
}

search.addEventListener("input", () => {
  page = 0;
  history.replaceState(null, "", search.value ? `?q=${encodeURIComponent(search.value)}` : location.pathname);
  draw();
});
