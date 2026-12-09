
// ==========================================
// HABITLY - CODGEN WEEK 2
// ==========================================

// 1. Today's date
const today = new Date().toLocaleDateString("en-CA");

// Display today's date
document.getElementById("today-date").textContent =
  new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

// 2. Default habits
const defaultHabits = [
  { id: 1, name: "Drink 8 glasses of water", emoji: "💧", completedDates: [] },
  { id: 2, name: "Morning run", emoji: "🏃", completedDates: [] },
  { id: 3, name: "Read 20 pages", emoji: "📚", completedDates: [] },
  { id: 4, name: "Solve one DSA problem", emoji: "💻", completedDates: [] },
  { id: 5, name: "10 minutes of meditation", emoji: "🧘", completedDates: [] }
];

// 3. Load habits from localStorage
function loadHabits() {
  try {
    const saved = localStorage.getItem("habitly-habits");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every(h =>
          h &&
          Number.isFinite(h.id) &&
          typeof h.name === "string" &&
          typeof h.emoji === "string" &&
          Array.isArray(h.completedDates)
        )
      ) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Error loading habits:", error);
  }

  return defaultHabits.map(h => ({ ...h, completedDates: [] }));
}

let habits = loadHabits();
let selectedEmoji = "💧";

// 4. Save habits
function saveHabits() {
  try {
    localStorage.setItem("habitly-habits", JSON.stringify(habits));
  } catch (error) {
    console.error("Error saving habits:", error);
    showMessage("Could not save data. Check browser storage.", true);
  }
}

// 5. Escape text before adding it to HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// 6. Create one habit card
function createHabitCard(habit) {
  const completed = habit.completedDates.includes(today);

  return `
    <article class="habit-card ${completed ? "completed" : ""}">
      <div class="habit-emoji">${escapeHTML(habit.emoji)}</div>

      <h3 class="habit-name">${escapeHTML(habit.name)}</h3>

      <p class="habit-streak">
        ${completed ? "✅ Completed today" : "✨ Keep going!"}
      </p>

      <button
        class="btn complete-btn ${completed ? "is-completed" : ""}"
        data-action="complete"
        data-id="${habit.id}"
        type="button"
      >
        ${completed ? "✓ Completed" : "Complete"}
      </button>

      <button
        class="delete-btn"
        data-action="delete"
        data-id="${habit.id}"
        type="button"
        aria-label="Delete ${escapeHTML(habit.name)}"
      >
        🗑 Delete
      </button>
    </article>
  `;
}

// 7. Render all habits
function renderHabits() {
  const habitList = document.getElementById("habit-list");

  if (habits.length === 0) {
    habitList.innerHTML = `
      <p class="empty-message">
        🌱 No habits yet! Add your first habit above.
      </p>
    `;
  } else {
    habitList.innerHTML = habits.map(createHabitCard).join("");
  }

  updateSummary();
}

// 8. Update summary
function updateSummary() {
  const completedCount = habits.filter(h =>
    h.completedDates.includes(today)
  ).length;

  const total = habits.length;

  document.getElementById("done-today").textContent =
    `${completedCount}/${total}`;

  document.getElementById("total-habits").textContent = total;

  const rate = total === 0
    ? 0
    : Math.round((completedCount / total) * 100);

  document.getElementById("completion-rate").textContent =
    `${rate}%`;
}

// 9. Show messages
function showMessage(message, isError = false) {
  const messageBox = document.getElementById("form-message");

  messageBox.textContent = message;
  messageBox.style.color = isError ? "#dc2626" : "#0F9488";
}

// 10. Add a new habit
document.getElementById("habit-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const input = document.getElementById("habit-input");
  const name = input.value.trim();

  if (!name) {
    showMessage("Please enter a habit name.", true);
    input.focus();
    return;
  }

  const duplicate = habits.some(h =>
    h.name.toLowerCase() === name.toLowerCase()
  );

  if (duplicate) {
    showMessage("This habit already exists!", true);
    return;
  }

  habits.push({
    id: Date.now(),
    name: name,
    emoji: selectedEmoji,
    completedDates: []
  });

  saveHabits();
  renderHabits();

  input.value = "";
  selectedEmoji = "💧";

  document.querySelectorAll(".emoji-option").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.emoji === selectedEmoji
    );
  });

  showMessage("Your new habit was added successfully! 🎉");
});

// 11. Emoji selection
document.querySelectorAll(".emoji-option").forEach(button => {
  button.addEventListener("click", function() {
    selectedEmoji = this.dataset.emoji;

    document.querySelectorAll(".emoji-option").forEach(item => {
      item.classList.remove("selected");
    });

    this.classList.add("selected");
  });
});

// 12. Complete and delete habits
document.getElementById("habit-list").addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  const habit = habits.find(h => h.id === id);

  if (!habit) return;

  if (action === "complete") {
    const index = habit.completedDates.indexOf(today);

    if (index === -1) {
      habit.completedDates.push(today);
    } else {
      habit.completedDates.splice(index, 1);
    }

    saveHabits();
    renderHabits();
  }

  if (action === "delete") {
    const confirmDelete = confirm(
      `Are you sure you want to delete "${habit.name}"?`
    );

    if (confirmDelete) {
      habits = habits.filter(h => h.id !== id);

      saveHabits();
      renderHabits();
    }
  }
});

// 13. Daily Quote API
async function loadDailyQuote() {
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");

  quoteText.textContent = "Loading...";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch(
      "https://dummyjson.com/quotes/random"
    );

    if (!response.ok) {
      throw new Error("Quote API failed");
    }

    const data = await response.json();

    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `— ${data.author}`;

  } catch (error) {
    console.error("Quote error:", error);

    const fallbackQuotes = [
      {
        quote: "Small steps every day lead to big results.",
        author: "Unknown"
      },
      {
        quote: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
      },
      {
        quote: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
      }
    ];

    const quote = fallbackQuotes[
      Math.floor(Math.random() * fallbackQuotes.length)
    ];

    quoteText.textContent = `"${quote.quote}"`;
    quoteAuthor.textContent = `— ${quote.author}`;
  }
}

// 14. Start Habitly
renderHabits();
loadDailyQuote();
