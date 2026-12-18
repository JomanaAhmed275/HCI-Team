
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addUser, getUsers } from "../services/api";
import { useUser } from "../context/UserContext";
import "../styles/CreateAccount.css";

import avatar1 from "../assets/avatar 1.jpg";
import avatar2 from "../assets/avatar 2.png";
import avatar3 from "../assets/avatar 3.avif";
import avatar4 from "../assets/avatar 4.jpg";
import avatar5 from "../assets/avatar 5.jfif";
import avatar6 from "../assets/avatar 6.avif";

const avatars = [
  avatar1,
  avatar2,
  avatar3,
  avatar4,
  avatar5,
  avatar6,
];

function CreateAccount() {
  const navigate = useNavigate();
  const { loginUser } = useUser();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    major: "",
    university: "",
    bio: "",
    avatar: avatars[0],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };


const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    setLoading(true);
    setError("");

    const normalizedEmail = formData.email.trim().toLowerCase();
    const users = await getUsers();

    const emailExists = users.some(
      (user) => user.email?.trim().toLowerCase() === normalizedEmail
    );

    if (emailExists) {
      setError("This email is already registered. Please use another email.");
      return;
    }

    const newUser = await addUser({
      ...formData,
      email: normalizedEmail,
    });

    loginUser(newUser);
    navigate("/dashboard");

  // eslint-disable-next-line no-unused-vars
  } catch (err) {
    setError("Unable to create your account. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="create-account-page">
      <div className="create-account-container">
        <div className="create-account-heading">
          <span className="create-account-eyebrow">GET STARTED</span>
          <h1>Create Your Account</h1>
          <p>Join Campus Flow and make your learning journey more organized.</p>
        </div>

        <form className="create-account-card" onSubmit={handleSubmit}>
          <div className="avatar-selection">
            <h3>Choose Your Avatar</h3>
            <p>Select a profile picture for your account.</p>

            <div className="avatar-options">
              {avatars.map((avatar) => (
                <button
                  type="button"
                  key={avatar}
                  className={`avatar-option ${
                    formData.avatar === avatar ? "selected" : ""
                  }`}
                  onClick={() =>
                    setFormData((previous) => ({ ...previous, avatar }))
                  }
                >
                  <img src={avatar} alt="Avatar option" />
                </button>
              ))}
            </div>
          </div>

          <div className="create-account-fields">
            <div className="create-account-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="create-account-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
              />
            </div>

            <div className="create-account-field">
              <label htmlFor="major">Major</label>
              <input
                id="major"
                name="major"
                value={formData.major}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
                required
              />
            </div>

            <div className="create-account-field">
              <label htmlFor="university">University</label>
              <input
                id="university"
                name="university"
                value={formData.university}
                onChange={handleChange}
                placeholder="Enter your university"
                required
              />
            </div>
          </div>

          {error && <p className="create-account-error">{error}</p>}

          <button
            type="submit"
            className="create-account-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default CreateAccount;
