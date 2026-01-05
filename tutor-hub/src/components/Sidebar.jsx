import React from "react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "hub", label: "Hub", icon: "🏠" },
    { id: "chat", label: "Chat", icon: "💬" },
    { id: "practice", label: "Practice", icon: "📚" },
    { id: "calendar", label: "Calendar", icon: "📅" },
    { id: "options", label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="sidebar">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`sidebar-tab ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
        </div>
      ))}
    </div>
  );
}