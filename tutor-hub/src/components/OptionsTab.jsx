import React, { useState } from "react";

export default function OptionsTab({ darkMode, setDarkMode }) {
  const [userInfo, setUserInfo] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    password: "********",
    username: "johndoe123",
    joinDate: "January 2024",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [editForm, setEditForm] = useState({ ...userInfo });

  const handleSave = () => {
    setUserInfo(editForm);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setEditForm({ ...userInfo });
    setIsEditing(false);
  };

  return (
    <div className="options-tab">
      <h2>Settings</h2>

      {/* Dark Mode Section */}
      <div className="settings-section">
        <h3>🌓 Appearance</h3>
        <div className="setting-item">
          <div className="setting-info">
            <h4>Dark Mode</h4>
            <p>Toggle between light and dark theme</p>
          </div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* Profile Section */}
      <div className="settings-section">
        <div className="section-header">
          <h3>👤 Profile Information</h3>
          {!isEditing && (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          )}
        </div>

        <div className="profile-grid">
          <div className="profile-item">
            <label>Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
              />
            ) : (
              <p>{userInfo.name}</p>
            )}
          </div>

          <div className="profile-item">
            <label>Username</label>
            {isEditing ? (
              <input
                type="text"
                value={editForm.username}
                onChange={(e) =>
                  setEditForm({ ...editForm, username: e.target.value })
                }
              />
            ) : (
              <p>{userInfo.username}</p>
            )}
          </div>

          <div className="profile-item">
            <label>Email</label>
            {isEditing ? (
              <input
                type="email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm({ ...editForm, email: e.target.value })
                }
              />
            ) : (
              <p>{userInfo.email}</p>
            )}
          </div>

          <div className="profile-item">
            <label>Password</label>
            <div className="password-field">
              {isEditing ? (
                <input
                  type={showPassword ? "text" : "password"}
                  value={editForm.password}
                  onChange={(e) =>
                    setEditForm({ ...editForm, password: e.target.value })
                  }
                />
              ) : (
                <p>{showPassword ? userInfo.password : "••••••••"}</p>
              )}
              <button
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <div className="profile-item">
            <label>Member Since</label>
            <p>{userInfo.joinDate}</p>
          </div>
        </div>

        {isEditing && (
          <div className="edit-actions">
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Notifications Section */}
      <div className="settings-section">
        <h3>🔔 Notifications</h3>
        <div className="setting-item">
          <div className="setting-info">
            <h4>Email Notifications</h4>
            <p>Receive updates via email</p>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-info">
            <h4>Practice Reminders</h4>
            <p>Get reminded about upcoming practice sessions</p>
          </div>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-section danger-zone">
        <h3>⚠️ Danger Zone</h3>
        <button className="danger-btn">Delete Account</button>
      </div>
    </div>
  );
}