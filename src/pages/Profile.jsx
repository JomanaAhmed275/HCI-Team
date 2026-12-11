
import { useEffect, useRef, useState } from "react";
import { getUserById, updateUser, getCourses } from "../services/api";
import "../styles/Profile.css";

const CURRENT_USER_ID = "1";

const courseImages = [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=700",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=700",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700",
];

const getCourseImage = (course, index) => {
    const title = (course.courseTitle || "").toLowerCase();

    if (title.includes("react") || title.includes("javascript") || title.includes("programming")) {
        return courseImages[1];
    }

    if (title.includes("design") || title.includes("ui") || title.includes("ux")) {
        return courseImages[2];
    }

    if (title.includes("html") || title.includes("css") || title.includes("web")) {
        return courseImages[3];
    }

    return courseImages[index % courseImages.length];
};

function Profile() {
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
    const [theme, setTheme] = useState(
        localStorage.getItem("campus-flow-theme") || "light"
    );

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

                const currentUser = await getUserById(CURRENT_USER_ID);

                setUser(currentUser);
                setFormData({
                    fullName: currentUser.fullName || "",
                    email: currentUser.email || "",
                    major: currentUser.major || "",
                    university: currentUser.university || "",
                    bio: currentUser.bio || "",
                    avatar: currentUser.avatar || "",
                });
                // eslint-disable-next-line no-unused-vars
            } catch (err) {
                setError("Unable to load profile. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, []);

    useEffect(() => {
        const loadCourses = async () => {
            try {
                setCoursesLoading(true);
                setCoursesError("");

                const allCourses = await getCourses();

                const userCourses = allCourses.filter(
                    (course) => String(course.userId) === CURRENT_USER_ID
                );

                setCourses(userCourses);
                // eslint-disable-next-line no-unused-vars
            } catch (err) {
                setCoursesError("Unable to load your courses. Please try again.");
            } finally {
                setCoursesLoading(false);
            }
        };

        loadCourses();
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("campus-flow-theme", theme);
    }, [theme]);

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

            const updatedUser = await updateUser(user.id, formData);

            setUser(updatedUser);
            setFormData({
                fullName: updatedUser.fullName || "",
                email: updatedUser.email || "",
                major: updatedUser.major || "",
                university: updatedUser.university || "",
                bio: updatedUser.bio || "",
                avatar: updatedUser.avatar || "",
            });

            setIsEditing(false);
            setSuccess("Your profile has been updated successfully.");
            // eslint-disable-next-line no-unused-vars
        } catch (err) {
            setError("Unable to save changes. Please try again.");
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
                <p className="profile-error">{error || "Profile not found."}</p>
            </div>
        );
    }

    return (
        <main className={`profile-page ${theme}`}>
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
                        <button className="edit-profile-btn" onClick={handleEdit}>
                            <span>✎</span> Edit Profile
                        </button>
                    )}
                </div>

                {error && <div className="profile-alert error">{error}</div>}
                {success && <div className="profile-alert success">{success}</div>}

                <section className="profile-card profile-overview">
                    <div className="profile-cover"></div>

                    <div className="profile-overview-content">
                        <div
                            className={`profile-avatar-wrapper ${isEditing ? "editable" : ""}`}
                            onClick={handleImageClick}
                            role={isEditing ? "button" : undefined}
                            tabIndex={isEditing ? 0 : undefined}
                            onKeyDown={(event) => {
                                if (isEditing && (event.key === "Enter" || event.key === " ")) {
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

                                <button type="submit" className="save-btn" disabled={saving}>
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        )}
                    </section>
                </form>

                <section className="my-courses-section">
                    <div className="courses-heading">
                        <div>
                            <p className="profile-eyebrow">YOUR LEARNING JOURNEY</p>
                            <h2>My Courses</h2>
                            <p>Explore the courses you're currently enrolled in.</p>
                        </div>

                        <div className="courses-count">
                            <strong>{courses.length}</strong>
                            <span>{courses.length === 1 ? "Course" : "Courses"}</span>
                        </div>
                    </div>

                    {coursesLoading ? (
                        <p className="profile-message">Loading your courses...</p>
                    ) : coursesError ? (
                        <p className="profile-error">{coursesError}</p>
                    ) : courses.length === 0 ? (
                        <div className="empty-courses">
                            <span>📚</span>
                            <h3>No courses yet</h3>
                            <p>Courses linked to your account will appear here.</p>
                        </div>
                    ) : (
                        <div className="profile-courses-grid">
                            {courses.map((course, index) => (
                                <article className="profile-course-card" key={course.id}>
                                    <div className="course-image-wrapper">
                                        <img
                                            src={course.image || getCourseImage(course, index)}
                                            alt={course.courseTitle}
                                        />
                                        <span className="course-code">{course.code}</span>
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

                <section className="profile-card preferences-card">
                    <div className="section-heading">
                        <div>
                            <h2>Preferences</h2>
                            <p>Customize your Campus Flow experience.</p>
                        </div>
                        <span className="section-icon">⚙</span>
                    </div>

                    <div className="theme-setting">
                        <div>
                            <h3>Appearance</h3>
                            <p>Choose how Campus Flow looks on your device.</p>
                        </div>

                        <select
                            value={theme}
                            onChange={(event) => setTheme(event.target.value)}
                        >
                            <option value="light">Light Mode</option>
                            <option value="dark">Dark Mode</option>
                        </select>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Profile;
