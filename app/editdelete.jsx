import { deleteUser, updateEmail, updatePassword } from "firebase/auth";
import { useState } from "react";
import { auth } from "../firebase"; // make sure this points to your firebase.js

const EditDelete = () => {
  const user = auth.currentUser; // get logged-in user
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  // Update email
  const handleUpdateEmail = async () => {
    if (!user) {
      setMessage("No user logged in.");
      return;
    }
    try {
      await updateEmail(user, newEmail);
      setMessage("Email updated successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Update password
  const handleUpdatePassword = async () => {
    if (!user) {
      setMessage("No user logged in.");
      return;
    }
    try {
      await updatePassword(user, newPassword);
      setMessage("Password updated successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete account
  const handleDeleteAccount = async () => {
    if (!user) {
      setMessage("No user logged in.");
      return;
    }
    try {
      await deleteUser(user);
      setMessage("Account deleted successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-4">Edit / Delete Account</h2>

        {/* Update Email */}
        <input
          type="email"
          placeholder="New Email"
          className="w-full p-2 border rounded mb-2"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
        />
        <button
          onClick={handleUpdateEmail}
          className="w-full bg-blue-500 text-white py-2 rounded mb-3"
        >
          Update Email
        </button>

        {/* Update Password */}
        <input
          type="password"
          placeholder="New Password"
          className="w-full p-2 border rounded mb-2"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button
          onClick={handleUpdatePassword}
          className="w-full bg-yellow-500 text-white py-2 rounded mb-3"
        >
          Update Password
        </button>

        {/* Delete Account */}
        <button
          onClick={handleDeleteAccount}
          className="w-full bg-red-600 text-white py-2 rounded"
        >
          Delete Account
        </button>

        {message && <p className="text-center mt-4 text-sm text-red-500">{message}</p>}
      </div>
    </div>
  );
};

export default EditDelete;
