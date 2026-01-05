import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HubTab from "./components/HubTab";
import ChatTab from "./components/ChatTab";
import PracticeTab from "./components/PracticeTab";
import CalendarTab from "./components/CalendarTab";
import OptionsTab from "./components/OptionsTab";

export default function App() {
  const [activeTab, setActiveTab] = useState("hub");
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const renderTab = () => {
    switch (activeTab) {
      case "hub":
        return <HubTab />;
      case "chat":
        return <ChatTab />;
      case "practice":
        return <PracticeTab />;
      case "calendar":
        return <CalendarTab />;
      case "options":
        return <OptionsTab darkMode={darkMode} setDarkMode={setDarkMode} />;
      default:
        return <HubTab />;
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="tab-content">{renderTab()}</div>
      </div>
    </div>
  );
}