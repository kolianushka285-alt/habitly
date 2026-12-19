
:root {
  --navy: #0B1F3A;
  --teal: #14B8A6;
  --teal-dark: #0F9488;
  --bg: #F8FAFC;
  --card: #FFFFFF;
  --text: #1E293B;
  --muted: #64748B;
  --border: #E2E8F0;
  --danger: #EF4444;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.container {
  width: 90%;
  max-width: 1100px;
  margin: auto;
}

/* HEADER */
.site-header {
  background: var(--navy);
  color: white;
  padding: 22px 0;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.logo {
  font-size: 28px;
  font-weight: 800;
}

.today {
  color: #CBD5E1;
  font-size: 14px;
}

/* DAILY QUOTE */
.quote-card {
  margin: 30px 0;
  padding: 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, #0B1F3A, #164E63);
  color: white;
  box-shadow: 0 8px 25px rgba(11,31,58,0.12);
}

.quote-label {
  color: #5EEAD4;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

#quote-text {
  font-size: 21px;
  font-weight: 600;
  margin-bottom: 12px;
}

#quote-author {
  color: #CBD5E1;
  font-size: 14px;
}

/* SUMMARY */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin: 25px 0 35px;
}

.stat-card {
  background: var(--card);
  padding: 22px;
  border-radius: 14px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.04);
  border: 1px solid var(--border);
}

.stat-label {
  color: var(--muted);
  font-size: 14px;
}

.stat-value {
  font-size: 28px;
  font-weight: 800;
  color: var(--navy);
  margin-top: 5px;
}

/* SECTION TITLE */
.section-title {
  font-size: 23px;
  font-weight: 800;
  color: var(--navy);
  margin-bottom: 18px;
}

/* WEEKLY CHART */
.chart-section {
  background: white;
  padding: 25px;
  border-radius: 16px;
  border: 1px solid var(--border);
  margin-bottom: 30px;
}

.chart-description {
  color: var(--muted);
  font-size: 14px;
  margin-top: -12px;
  margin-bottom: 22px;
}

.chart {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  gap: 12px;
  min-height: 190px;
  padding: 15px 5px 0;
  border-bottom: 1px solid var(--border);
}

.chart-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 180px;
  gap: 8px;
}

.bar-value {
  font-size: 12px;
  font-weight: 700;
  color: var(--navy);
}

.bar-track {
  width: 100%;
  max-width: 42px;
  height: 125px;
  display: flex;
  align-items: flex-end;
  background: #F1F5F9;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
}

.bar-fill {
  width: 100%;
  min-height: 0;
  background: linear-gradient(180deg, #14B8A6, #0F9488);
  border-radius: 7px 7px 0 0;
  transition: height 0.3s ease;
}

.bar-day {
  font-size: 12px;
  color: var(--muted);
  font-weight: 600;
}

/* ADD HABIT */
.add-habit-section {
  background: white;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--border);
  margin-bottom: 30px;
}

#habit-form {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

#habit-input {
  flex: 1;
  min-width: 180px;
  padding: 13px 15px;
  border: 1px solid var(--border);
  border-radius: 9px;
  font-size: 15px;
  outline: none;
}

#habit-input:focus {
  border-color: var(--teal);
  box-shadow: 0 0 0 3px rgba(20,184,166,0.12);
}

/* EMOJI PICKER */
.emoji-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin: 15px 0;
}

.emoji-option {
  border: 1px solid var(--border);
  background: white;
  border-radius: 9px;
  padding: 8px 11px;
  font-size: 21px;
  cursor: pointer;
  transition: 0.2s;
}

.emoji-option:hover,
.emoji-option.selected {
  border-color: var(--teal);
  background: #CCFBF1;
}

/* BUTTONS */
.btn {
  border: none;
  border-radius: 9px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-btn {
  background: var(--teal);
  color: white;
}

.add-btn:hover {
  background: var(--teal-dark);
  transform: translateY(-2px);
}

#form-message {
  width: 100%;
  margin-top: 12px;
  font-size: 14px;
}

/* FILTERS */
.filter-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.filter-btn {
  padding: 10px 18px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: white;
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.filter-btn:hover,
.filter-btn.active {
  background: var(--teal);
  border-color: var(--teal);
  color: white;
}

/* HABIT CARDS */
.habit-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-bottom: 40px;
}

.habit-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 15px;
  padding: 22px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.04);
  transition: 0.2s;
}

.habit-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.07);
}

.habit-card.completed {
  border-color: var(--teal);
}

.habit-emoji {
  font-size: 30px;
  margin-bottom: 10px;
}

.habit-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--navy);
}

.habit-streak {
  font-size: 13px;
  color: var(--muted);
  margin: 7px 0 15px;
}

/* COMPLETE BUTTON */
.complete-btn {
  background: var(--teal);
  color: white;
  border: none;
  border-radius: 9px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  margin-right: 8px;
  transition: all 0.2s ease;
}

.complete-btn:hover {
  background: var(--teal-dark);
  transform: translateY(-2px);
}

.complete-btn.is-completed {
  background: #DCFCE7;
  color: #166534;
}

/* DELETE BUTTON */
.delete-btn {
  background: #FEE2E2;
  color: #B91C1C;
  border: none;
  border-radius: 9px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  margin-left: 5px;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: #FECACA;
  transform: translateY(-2px);
}

/* EMPTY MESSAGE */
.empty-message {
  grid-column: 1 / -1;
  text-align: center;
  padding: 35px 15px;
  color: var(--muted);
  background: white;
  border: 1px dashed #CBD5E1;
  border-radius: 15px;
}

/* FOOTER */
.site-footer {
  text-align: center;
  padding: 25px;
  color: var(--muted);
  font-size: 13px;
  border-top: 1px solid var(--border);
}

.site-footer a {
  color: var(--teal-dark);
}

/* TABLET */
@media (max-width: 768px) {
  .container {
    width: 92%;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .habit-grid {
    grid-template-columns: 1fr;
  }

  .header-inner {
    flex-direction: column;
    text-align: center;
  }

  #quote-text {
    font-size: 18px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .stats {
    grid-template-columns: 1fr;
  }

  .quote-card {
    padding: 20px;
  }

  .add-habit-section,
  .chart-section {
    padding: 17px;
  }

  #habit-form {
    flex-direction: column;
  }

  #habit-input,
  .add-btn {
    width: 100%;
  }

  .habit-card {
    padding: 18px;
  }

  .complete-btn,
  .delete-btn {
    padding: 11px 14px;
    font-size: 13px;
  }

  .chart {
    gap: 5px;
  }

  .bar-day {
    font-size: 10px;
  }
}
