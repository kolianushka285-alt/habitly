
 // ==========================================
 // HABITLY - CODGEN WEEK 3
 // ==========================================

// 1. Date helper
function getDateNDaysAgo(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const today = getDateNDaysAgo(0);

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
let currentFilter = "all";

// 4. Save habits
function saveHabits() {
  try {
    localStorage.setItem("habitly-habits", JSON.stringify(habits));
  } catch (error) {
    console.error("Error saving habits:", error);
    showMessage("Could not save data. Check browser storage.", true);
  }
}

// 5. Escape HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// 6. Calculate current streak
function calculateStreak(habit) {
  let streak = 0;

  let daysAgo = habit.completedDates.includes(today) ? 0 : 1;

  while (habit.completedDates.includes(getDateNDaysAgo(daysAgo))) {
    streak++;
    daysAgo++;
  }

  return streak;
}

// 7. Calculate best historical streak
function calculateBestStreak(habit) {
  const dates = [...new Set(habit.completedDates)]
    .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date))
    .sort();

  let best = 0;
  let current = 0;
  let previousDate = null;

  dates.forEach(dateString => {
    const date = new Date(dateString + "T12:00:00");

    if (previousDate) {
      const difference =
        Math.round((date - previousDate) / 86400000);

      if (difference === 1) {
        current++;
      } else {
        current = 1;
      }
    } else {
      current = 1;
    }

    best = Math.max(best, current);
    previousDate = date;
  });

  return best;
}

// 8. Create habit card
function createHabitCard(habit) {
  const completed = habit.completedDates.includes(today);
  const streak = calculateStreak(habit);

  return `
    <article class="habit-card ${completed ? "completed" : ""}">

      <div class="habit-emoji">
        ${escapeHTML(habit.emoji)}
      </div>

      <h3 class="habit-name">
        ${escapeHTML(habit.name)}
      </h3>

      <p class="habit-streak">
        🔥 ${streak} Day Streak
        ${completed ? " | ✅ Completed today" : " | ✨ Keep going!"}
      </p>

      <button
        class="complete-btn ${completed ? "is-completed" : ""}"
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

// 9. Render habits with filters
function renderHabits() {
  const habitList = document.getElementById("habit-list");

  let filteredHabits = habits;

  if (currentFilter === "done") {
    filteredHabits = habits.filter(h =>
      h.completedDates.includes(today)
    );
  }

  if (currentFilter === "pending") {
    filteredHabits = habits.filter(h =>
      !h.completedDates.includes(today)
    );
  }

  if (filteredHabits.length === 0) {
    let message = "🌱 No habits yet! Add your first habit above.";

    if (habits.length > 0 && currentFilter === "done") {
      message = "No habits completed today yet.";
    }

    if (habits.length > 0 && currentFilter === "pending") {
      message = "🎉 All habits completed today!";
    }

    habitList.innerHTML = `
      <p class="empty-message">${message}</p>
    `;
  } else {
    habitList.innerHTML = filteredHabits.map(createHabitCard).join("");
  }

  updateSummary();
  updateWeeklyChart();
}

// 10. Update summary statistics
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

  // Best streak across all habits
  const bestStreak = habits.reduce((best, habit) =>
    Math.max(best, calculateBestStreak(habit)), 0
  );

  document.getElementById("best-streak").textContent =
    `${bestStreak} days`;

  // Weekly completion rate
  let weeklyCompleted = 0;

  habits.forEach(habit => {
    for (let i = 0; i < 7; i++) {
      if (habit.completedDates.includes(getDateNDaysAgo(i))) {
        weeklyCompleted++;
      }
    }
  });

  const possibleCompletions = total * 7;

  const weeklyRate = possibleCompletions === 0
    ? 0
    : Math.round((weeklyCompleted / possibleCompletions) * 100);

  document.getElementById("weekly-rate").textContent =
    `${weeklyRate}%`;
}

// 11. Weekly bar chart
function updateWeeklyChart() {
  const chart = document.getElementById("weekly-chart");

  const days = [];

  for (let i = 6; i >= 0; i--) {
    const dateString = getDateNDaysAgo(i);

    const completedCount = habits.filter(h =>
      h.completedDates.includes(dateString)
    ).length;

    const date = new Date(dateString + "T12:00:00");

    const dayName = date.toLocaleDateString("en-IN", {
      weekday: "short"
    });

    days.push({
      name: dayName,
      count: completedCount
    });
  }

  const maxCount = Math.max(
    1,
    habits.length,
    ...days.map(day => day.count)
  );

  chart.innerHTML = days.map(day => {
    const height = habits.length === 0
      ? 0
      : (day.count / maxCount) * 100;

    return `
      <div class="chart-column">

        <span class="bar-value">${day.count}</span>

        <div class="bar-track">
          <div
            class="bar-fill"
            style="height: ${height}%"
            title="${day.count} completed"
          ></div>
        </div>

        <span class="bar-day">${day.name}</span>

      </div>
    `;
  }).join("");
}

// 12. Show messages
function showMessage(message, isError = false) {
  const messageBox = document.getElementById("form-message");

  messageBox.textContent = message;
  messageBox.style.color = isError ? "#dc2626" : "#0F9488";
}

// 13. Add a new habit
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

// 14. Emoji selection
document.querySelectorAll(".emoji-option").forEach(button => {
  button.addEventListener("click", function() {
    selectedEmoji = this.dataset.emoji;

    document.querySelectorAll(".emoji-option").forEach(item => {
      item.classList.remove("selected");
    });

    this.classList.add("selected");
  });
});

// 15. Complete and delete habits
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

// 16. Filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", function() {
    currentFilter = this.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");

    renderHabits();
  });
});

// 17. Daily Quote API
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

// 18. Start Habitly
renderHabits();
loadDailyQuote();
