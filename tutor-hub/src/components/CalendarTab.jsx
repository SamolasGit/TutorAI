import React, { useState } from "react";

export default function CalendarTab() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);
  const [notes, setNotes] = useState({});
  const [noteInput, setNoteInput] = useState("");

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDay(null);
  };

  const handleSelectDay = (day) => {
    setSelectedDay(day);
    const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
    setNoteInput(notes[dateKey] || "");
  };

  const handleSaveNote = () => {
    if (!selectedDay) return;
    const dateKey = `${currentYear}-${currentMonth + 1}-${selectedDay}`;
    setNotes((prev) => ({ ...prev, [dateKey]: noteInput }));
    alert("Note saved!");
  };

  const renderDays = () => {
    const dayButtons = [];

    for (let i = 0; i < firstDay; i++) {
      dayButtons.push(
        <div key={`empty-${i}`} className="calendar-day empty"></div>
      );
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
      const hasNote = notes[dateKey];
      dayButtons.push(
        <button
          key={day}
          className={`calendar-day ${selectedDay === day ? "selected" : ""} ${
            hasNote ? "has-note" : ""
          }`}
          onClick={() => handleSelectDay(day)}
        >
          {day}
        </button>
      );
    }

    return dayButtons;
  };

  return (
    <div className="calendar-tab">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>&lt; Prev</button>
        <h2>
          {monthNames[currentMonth]} {currentYear}
        </h2>
        <button onClick={handleNextMonth}>Next &gt;</button>
      </div>

      <div className="calendar-grid-week">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="calendar-weekday">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">{renderDays()}</div>

      {selectedDay && (
        <div className="note-editor">
          <h3>
            Note for {monthNames[currentMonth]} {selectedDay}, {currentYear}
          </h3>
          <textarea
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="Write your note here..."
          />
          <button onClick={handleSaveNote}>Save Note</button>
        </div>
      )}
    </div>
  );
}