
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addUser, getUsers } from "../services/api";
import { useUser } from "../context/UserContext";
import "../styles/CreateAccount.css";

const avatars = [
  "https://t4.ftcdn.net/jpg/09/61/69/75/360_F_961697523_EFd1m8P4tdcwB0TYvlQAagqKR1xHSuwk.jpg",
  "https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png",
  "https://img.magnific.com/free-vector/smiling-young-man-illustration_1308-174669.jpg",
  "https://t4.ftcdn.net/jpg/08/23/95/89/360_F_823958944_1c9covIC7Tl7eyJtWoTiXc0L4vP6f43q.jpg",
  "https://media.licdn.com/dms/image/v2/D5610AQFgOF8uzCwR3w/image-shrink_800/image-shrink_800/0/1707746429259?e=2147483647&v=beta&t=CtET9Rd6ZontkJ898WXZ_x8i3ZdaDT4Y-ARQD1ecCYU",
  "https://img.magnific.com/premium-psd/3d-render-young-businesswoman-with-long-brown-hair-wearing-light-blue-blazer-white-shirt-she-looks-friendly-approachable-perfect-avatar-professional-woman_632498-32059.jpg?semt=ais_hybrid&w=740&q=80",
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
