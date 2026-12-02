(() => {
  const storageKey = "campusflow-demo-checklist-v1";
  const initialNode = document.getElementById("initial-tasks");
  const listNode = document.getElementById("task-list");
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const summary = document.getElementById("task-summary");
  const resetButton = document.getElementById("reset-tasks");

  if (!initialNode || !listNode || !form || !input || !summary || !resetButton) return;

  let defaults = [];
  try {
    defaults = JSON.parse(initialNode.textContent || "[]");
  } catch (error) {
    defaults = [];
  }

  const loadTasks = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : defaults;
    } catch (error) {
      return defaults;
    }
  };

  let tasks = loadTasks();

  const saveTasks = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
      // The checklist still works for this page view if browser storage is disabled.
    }
  };

  const updateSummary = () => {
    const done = tasks.filter((task) => task.done).length;
    summary.innerHTML = `${String(done).padStart(2, "0")} <small>/ ${String(tasks.length).padStart(2, "0")}</small>`;
  };

  const render = () => {
    listNode.replaceChildren();
    if (tasks.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No tasks yet. Add one small next step.";
      listNode.appendChild(empty);
    }

    tasks.forEach((task) => {
      const row = document.createElement("div");
      row.className = `task-row${task.done ? " completed" : ""}`;

      const button = document.createElement("button");
      button.type = "button";
      button.className = `task-check${task.done ? " done" : ""}`;
      button.textContent = task.done ? "✓" : "";
      button.setAttribute("aria-label", task.done ? "Mark task incomplete" : "Mark task complete");
      button.addEventListener("click", () => {
        task.done = !task.done;
        saveTasks();
        render();
      });

      const text = document.createElement("span");
      text.className = "task-text";
      text.textContent = task.text;

      const course = document.createElement("span");
      course.className = "task-course";
      course.textContent = task.course || "PERSONAL";

      row.append(button, text, course);
      listNode.appendChild(row);
    });
    updateSummary();
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    tasks.push({ id: `task-${Date.now()}`, text, course: "PERSONAL", done: false });
    input.value = "";
    saveTasks();
    render();
  });

  resetButton.addEventListener("click", () => {
    tasks = defaults.map((task) => ({ ...task }));
    saveTasks();
    render();
  });

  render();
})();
