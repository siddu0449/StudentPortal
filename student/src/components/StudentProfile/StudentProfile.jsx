import React, { useState, useEffect } from "react";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  address: "",
  profilePicUrl: "",
};

const StudentProfile = ({ user, onSave }) => {
  // user prop assumed to have user info if logged in
  const [profile, setProfile] = useState(initialProfile);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        dob: user.dob || "",
        address: user.address || "",
        profilePicUrl: user.profilePicUrl || "",
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Mock upload to cloudinary or similar
    // Replace with actual upload logic
    const fakeUpload = new Promise((resolve) => {
      setTimeout(() => resolve(URL.createObjectURL(file)), 1000);
    });

    const url = await fakeUpload;
    setProfile((prev) => ({ ...prev, profilePicUrl: url }));
  };

  const validatePasswordChange = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("All password fields are required.");
      return false;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return false;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleSave = () => {
    if (!validatePasswordChange() && (currentPassword || newPassword || confirmPassword)) {
      // Password fields filled but invalid
      return;
    }

    // Here you would call your API to save profile and password change
    // For demo, we just show a message

    setSaveMessage("Profile updated successfully!");
    if (onSave) onSave(profile);
    
    // Reset password fields
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  if (!user) {
    return <p>Please log in to view your profile.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl font-semibold mb-6">Student Profile</h2>

      {/* Profile Picture */}
      <div className="mb-6 flex items-center space-x-4">
        <img
          src={profile.profilePicUrl || "https://via.placeholder.com/100"}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border"
        />
        <div>
          <label className="cursor-pointer text-blue-600 hover:underline">
            Upload New Picture
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePicChange}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Profile Form */}
      <div className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleInputChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Email (read-only)</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            readOnly
            className="w-full border px-3 py-2 rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleInputChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={profile.dob}
            onChange={handleInputChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Address</label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleInputChange}
            rows="3"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
      </div>

      {/* Change Password */}
      <div className="mt-8 border-t pt-6">
        <h3 className="text-xl font-semibold mb-4">Change Password</h3>

        <div className="space-y-4 max-w-md">
          <div>
            <label className="block font-medium mb-1">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          {passwordError && (
            <p className="text-red-600 text-sm">{passwordError}</p>
          )}
        </div>
      </div>

      {/* Save Button & Message */}
      <div className="mt-8">
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
        {saveMessage && (
          <p className="mt-3 text-green-600 font-medium">{saveMessage}</p>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
