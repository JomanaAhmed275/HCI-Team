
import { useEffect, useRef, useState } from "react";
import { getUserById, updateUser, getCourses } from "../services/api";
import { useUser } from "../context/UserContext";
import "../styles/Profile.css";

const courseImages = {
  REACT101: "https://i.pinimg.com/736x/14/52/01/1452016c57e52da425bf01245db5c4ef.jpg",
  JS101: "https://i.pinimg.com/736x/d3/dd/45/d3dd45341bb7755df4b7439686006a69.jpg",
  WEB101: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700",
  REACT201: "https://i.pinimg.com/736x/2f/3b/08/2f3b0886b8e75f47f2850c7bd00aaf25.jpg",
  UIUX101: "https://i.pinimg.com/1200x/9d/67/28/9d6728c5006f290836bc4fe2e679649b.jpg",
  JAVA101: "https://i.pinimg.com/736x/40/c3/a4/40c3a48c9374f05dbf9c46f546043023.jpg",
  DB101: "https://i.pinimg.com/736x/81/ae/b1/81aeb174c7172bc4ecffd0116949fd2a.jpg",
  PY101: "https://i.pinimg.com/736x/c4/60/93/c4609393da4efdc54f38da780e1d3cde.jpg",
  WEB201: "https://i.pinimg.com/736x/14/52/01/1452016c57e52da425bf01245db5c4ef.jpg",
  SE101: "https://i.pinimg.com/736x/c4/60/93/c4609393da4efdc54f38da780e1d3cde.jpg",
  DS101: "https://i.pinimg.com/736x/40/c3/a4/40c3a48c9374f05dbf9c46f546043023.jpg",
  NET101: "https://i.pinimg.com/736x/81/ae/b1/81aeb174c7172bc4ecffd0116949fd2a.jpg",
  JS201: "https://i.pinimg.com/736x/d3/dd/45/d3dd45341bb7755df4b7439686006a69.jpg",
};

const getCourseImage = (code) =>
  courseImages[code] || courseImages.WEB101;


function Profile() {
    const { currentUser, updateCurrentUser } = useUser();
    const currentUserId = String(currentUser?.id || "1");

    const [theme, setTheme] = useState(
        localStorage.getItem("campus-flow-theme") || "light"
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("campus-flow-theme", theme);
    }, [theme]);

    const [user, setUser] = useState(null);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        major: "",
        university: "",
        bio: "",
        avatar: "",
    });

    const [courses, setCourses] = useState([]);
    const [isEditing, setIsEditing] = useState(false);

    const [loading, setLoading] = useState(true);
    const [coursesLoading, setCoursesLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [coursesError, setCoursesError] = useState("");
    const [success, setSuccess] = useState("");

    const fileInputRef = useRef(null);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const loadedUser = await getUserById(currentUserId);

                const profileUser = {
                    ...loadedUser,
                    avatar: currentUser?.avatar || loadedUser.avatar || "",
                };

                setUser(profileUser);

                setFormData({
                    fullName: profileUser.fullName || "",
                    email: profileUser.email || "",
                    major: profileUser.major || "",
                    university: profileUser.university || "",
                    bio: profileUser.bio || "",
                    avatar: profileUser.avatar,
                });
            } catch (err) {
                console.error("Profile loading error:", err);
                setError("Unable to load profile. Please try again.");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [currentUserId]);

    useEffect(() => {
        const loadCourses = async () => {
            try {
                setCoursesLoading(true);
                setCoursesError("");

                const allCourses = await getCourses();

                const userCourses = allCourses.filter(
                    (course) => String(course.userId) === currentUserId
                );

                setCourses(userCourses);
            } catch (err) {
                console.error("Courses loading error:", err);
                setCoursesError("Unable to load your courses. Please try again.");
            } finally {
                setCoursesLoading(false);
            }
        };

        loadCourses();
    }, [currentUserId]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleImageClick = () => {
        if (isEditing) {
            fileInputRef.current?.click();
        }
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            event.target.value = "";
            return;
        }

        if (file.size > 500 * 1024) {
            setError("Image size must be 500 KB or less.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setFormData((previous) => ({
                ...previous,
                avatar: reader.result,
            }));

            setError("");
            setSuccess("");
        };

        reader.onerror = () => {
            setError("Unable to read this image.");
        };

        reader.readAsDataURL(file);
        event.target.value = "";
    };

    const handleEdit = () => {
        setSuccess("");
        setError("");
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFormData({
            fullName: user.fullName || "",
            email: user.email || "",
            major: user.major || "",
            university: user.university || "",
            bio: user.bio || "",
            avatar: user.avatar || "",
        });

        setIsEditing(false);
        setError("");
        setSuccess("");
    };

    const handleSave = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const dataToSave = {
                fullName: formData.fullName,
                email: formData.email,
                major: formData.major,
                university: formData.university,
                bio: formData.bio,
            };

            const updatedUser = await updateUser(user.id, dataToSave);

            const finalUser = {
                ...user,
                ...updatedUser,
                avatar: formData.avatar || user.avatar || "",
            };

            setUser(finalUser);
            updateCurrentUser(finalUser);

            setFormData({
                fullName: finalUser.fullName || "",
                email: finalUser.email || "",
                major: finalUser.major || "",
                university: finalUser.university || "",
                bio: finalUser.bio || "",
                avatar: finalUser.avatar,
            });

            setIsEditing(false);
            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            console.error("Profile update error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                "Unable to save changes. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-page">
                <p className="profile-message">Loading profile...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="profile-page">
                <p className="profile-error">
                    {error || "Profile not found."}
                </p>
            </div>
        );
    }

    return (
        <main className="profile-page">
            <div className="profile-container">

                <div className="profile-heading">
                    <div>
                        <p className="profile-eyebrow">ACCOUNT</p>
                        <h1>My Profile</h1>
                        <p className="profile-subtitle">
                            Manage your personal information and preferences.
                        </p>
                    </div>

                    {!isEditing && (
                        <button
                            className="edit-profile-btn"
                            onClick={handleEdit}
                        >
                            <span>✎</span> Edit Profile
                        </button>
                    )}
                </div>

                {error && (
                    <div className="profile-alert error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="profile-alert success">
                        {success}
                    </div>
                )}

                <section className="profile-card profile-overview">
                    <div className="profile-cover"></div>

                    <div className="profile-overview-content">

                        <div
                            className={`profile-avatar-wrapper ${isEditing ? "editable" : ""}`}
                            onClick={handleImageClick}
                            role={isEditing ? "button" : undefined}
                            tabIndex={isEditing ? 0 : undefined}
                            onKeyDown={(event) => {
                                if (
                                    isEditing &&
                                    (event.key === "Enter" || event.key === " ")
                                ) {
                                    event.preventDefault();
                                    handleImageClick();
                                }
                            }}
                        >
                            <img
                                className="profile-avatar"
                                src={formData.avatar || user.avatar}
                                alt={formData.fullName}
                                onError={(event) => {
                                    event.currentTarget.src =
                                        "https://ui-avatars.com/api/?name=User&background=176773&color=fff";
                                }}
                            />

                            {isEditing && (
                                <div className="avatar-edit-overlay">
                                    <span>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="22"
                                            height="22"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M14 4H10L8.5 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L14 4Z" />
                                            <circle cx="12" cy="13" r="3.5" />
                                        </svg>
                                    </span>
                                    <small>Change photo</small>
                                </div>
                            )}
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleImageChange}
                        />

                        <div className="profile-overview-info">
                            <h2>{formData.fullName}</h2>
                            <p>{formData.major}</p>
                            <span>{formData.university}</span>
                        </div>

                        <div className="profile-member">
                            <span className="online-dot"></span>
                            Student Account
                        </div>
                    </div>
                </section>

                <form onSubmit={handleSave}>
                    <section className="profile-card profile-info-card">

                        <div className="section-heading">
                            <div>
                                <h2>Personal Information</h2>
                                <p>Update your personal details.</p>
                            </div>
                            <span className="section-icon">♙</span>
                        </div>

                        <div className="profile-fields">

                            <div className="profile-field">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="major">Major</label>
                                <input
                                    id="major"
                                    name="major"
                                    value={formData.major}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="university">University</label>
                                <input
                                    id="university"
                                    name="university"
                                    value={formData.university}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    required
                                />
                            </div>

                            <div className="profile-field full-width">
                                <label htmlFor="bio">About Me</label>
                                <textarea
                                    id="bio"
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    rows="4"
                                    placeholder="Tell us a little about yourself..."
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="profile-form-actions">
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={handleCancel}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-btn"
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        )}
                    </section>
                </form>

                <section className="my-courses-section">

                    <div className="courses-heading">
                        <div>
                            <p className="profile-eyebrow">
                                YOUR LEARNING JOURNEY
                            </p>
                            <h2>My Courses</h2>
                            <p>
                                Explore the courses you're currently enrolled in.
                            </p>
                        </div>

                        <div className="courses-count">
                            <strong>{courses.length}</strong>
                            <span>
                                {courses.length === 1 ? "Course" : "Courses"}
                            </span>
                        </div>
                    </div>

                    {coursesLoading ? (
                        <p className="profile-message">
                            Loading your courses...
                        </p>
                    ) : coursesError ? (
                        <p className="profile-error">
                            {coursesError}
                        </p>
                    ) : courses.length === 0 ? (
                        <div className="empty-courses">

                            <span className="empty-courses-icon">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="38"
                                    height="38"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                                    <path d="M8 7h8M8 11h6" />
                                </svg>
                            </span>

                            <h3>No courses yet</h3>
                            <p>
                                Courses linked to your account will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="profile-courses-grid">
                            {courses.map((course) => (
                                <article
                                    className="profile-course-card"
                                    key={course.id}
                                >
                                    <div className="course-image-wrapper">
                                      <img
  src={getCourseImage(course.code)}
  alt={course.courseTitle}
/>
                                        <span className="course-code">
                                            {course.code}
                                        </span>
                                    </div>

                                    <div className="course-card-content">
                                        <h3>{course.courseTitle}</h3>

                                        <p className="course-instructor">
                                            <span>👨‍🏫</span>
                                            {course.instructor || "Instructor not specified"}
                                        </p>

                                        <p className="course-description">
                                            {course.description || "No course description available."}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                </section>

                <section className="settings-card profile-appearance">
                    <div className="settings-section-title">
                        <div className="settings-icon">◐</div>
                        <div>
                            <h2>Appearance</h2>
                            <p>Customize how Campus Flow looks.</p>
                        </div>
                    </div>

                    <div className="settings-option">
                        <div>
                            <h3>
                                {theme === "dark" ? "Dark Mode" : "Light Mode"}
                            </h3>
                            <p>Switch between light and dark themes.</p>
                        </div>

                        <button
                            type="button"
                            className={`settings-switch ${theme === "dark" ? "active" : ""}`}
                            onClick={() =>
                                setTheme(theme === "light" ? "dark" : "light")
                            }
                            aria-label="Toggle dark mode"
                            aria-pressed={theme === "dark"}
                        >
                            <span></span>
                        </button>
                    </div>
                </section>

            </div>
        </main>
    );
}

export default Profile;
