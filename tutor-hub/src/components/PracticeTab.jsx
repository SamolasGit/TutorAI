import React, { useState, useEffect } from "react";
import { initialCategories } from "./questionsData";

export default function PracticeTab() {
  const [categories] = useState(initialCategories);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [input, setInput] = useState("");
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem("practice_answers");
    return saved ? JSON.parse(saved) : {};
  });

  // --- RECURSIVE FILTER LOGIC ---
  const filteredCategories = React.useMemo(() => {
    if (!searchQuery.trim()) return categories;

    const query = searchQuery.toLowerCase();

    return categories
      .map((cat) => {
        // Filter subcategories first
        const matchedSubcategories = cat.subcategories
          .map((sub) => {
            const matchedQuestions = sub.questions.filter((q) =>
              q.question.toLowerCase().includes(query)
            );
            // Keep subcategory if name matches OR it has matched questions
            if (sub.name.toLowerCase().includes(query) || matchedQuestions.length > 0) {
              return { ...sub, questions: matchedQuestions };
            }
            return null;
          })
          .filter(Boolean);

        // Filter direct questions
        const matchedDirectQuestions = cat.questions.filter((q) =>
          q.question.toLowerCase().includes(query)
        );

        // Keep category if name matches OR it has matched subcategories OR matched direct questions
        if (
          cat.name.toLowerCase().includes(query) ||
          matchedSubcategories.length > 0 ||
          matchedDirectQuestions.length > 0
        ) {
          return {
            ...cat,
            subcategories: matchedSubcategories,
            questions: matchedDirectQuestions,
          };
        }
        return null;
      })
      .filter(Boolean);
  }, [searchQuery, categories]);

  // Auto-expand everything during search so users don't have to click folders
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const allIds = {};
      filteredCategories.forEach((cat) => {
        allIds[cat.id] = true;
      });
      setExpandedCategories(allIds);
    }
  }, [filteredCategories, searchQuery]);

  const handleSelectQuestion = (q) => {
    setSelectedItem(q);
    setInput(answers[q.id] || "");
  };

  const handleSaveAnswer = (val) => {
    const newVal = val !== undefined ? val : input;
    setAnswers((prev) => ({ ...prev, [selectedItem.id]: newVal }));
  };

  return (
    <div className="practice-tab">
      <div className="practice-content">
        {/* LEFT SIDE - Strictly Filtered Navigation */}
        <div className="categories-sidebar">
          <div className="search-container">
            <input
              type="text"
              className="search-bar"
              placeholder="Search curriculum..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="categories-tree">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <div key={category.id} className="category-item">
                  <div
                    className="category-header"
                    onClick={() =>
                      setExpandedCategories((p) => ({ ...p, [category.id]: !p[category.id] }))
                    }
                  >
                    <span className="expand-icon">
                      {expandedCategories[category.id] ? "▾" : "▸"}
                    </span>
                    <span className="category-name">{category.name}</span>
                  </div>

                  {expandedCategories[category.id] && (
                    <div className="subcategories">
                      {/* Subcategories */}
                      {category.subcategories.map((sub) => (
                        <div key={sub.id} className="subcategory-group">
                          <div className="subcategory-header">📁 {sub.name}</div>
                          <div className="subcategory-questions">
                            {sub.questions.map((q) => (
                              <div
                                key={q.id}
                                className={`question-item ${selectedItem?.id === q.id ? "selected" : ""}`}
                                onClick={() => handleSelectQuestion(q)}
                              >
                                <span className="status-dot">{answers[q.id] ? "●" : "○"}</span>
                                {q.question}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}

                      {/* Direct Questions */}
                      {category.questions.map((q) => (
                        <div
                          key={q.id}
                          className={`question-item ${selectedItem?.id === q.id ? "selected" : ""}`}
                          onClick={() => handleSelectQuestion(q)}
                        >
                          <span className="status-dot">{answers[q.id] ? "●" : "○"}</span>
                          {q.question}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-results">No matches found.</div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE - Workspace */}
        <div className="answer-editor">
          {selectedItem ? (
            <div className="editor-container">
              <div className="selected-question">
                <span className="badge">
                  {selectedItem.type === "objective" ? "Objective" : "Essay"}
                </span>
                <h3>{selectedItem.question}</h3>
              </div>

              {selectedItem.type === "objective" ? (
                <div className="options-grid">
                  {selectedItem.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={idx}
                        className={`option-btn ${answers[selectedItem.id] === letter ? "selected" : ""}`}
                        onClick={() => handleSaveAnswer(letter)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="essay-workspace">
                  <textarea
                    placeholder="Type your answer..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                  <button className="save-btn" onClick={() => handleSaveAnswer()}>
                    Save Response
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="no-selection">
              <p>Select a question to focus your workspace.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}