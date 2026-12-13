
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://internship-api-bv5j.onrender.com";

function App() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    internshipId: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  async function fetchInternships() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/internships`);

      if (!response.ok) {
        throw new Error("Failed to load internships");
      }

      const result = await response.json();
      setInternships(result.data || []);
    } catch (err) {
      setError(err.message || "Unable to connect to API");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInternships();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormMessage("");

    if (!formData.name.trim()) {
      setFormMessage("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormMessage("Enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setFormMessage("Enter a valid 10-digit phone number.");
      return;
    }

    if (!formData.internshipId) {
      setFormMessage("Please select an internship.");
      return;
    }

    if (formData.message.trim().length < 10) {
      setFormMessage("Message must contain at least 10 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Application failed");
      }

      setFormMessage("Application submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        internshipId: "",
        message: "",
      });
    } catch (err) {
      setFormMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Internship Board</h1>
        <p>Find Your Next Internship Opportunity</p>
      </header>

      <main className="container">
        <section>
          <h2>Available Internships</h2>

          {loading && <p>Loading internships...</p>}

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={fetchInternships}>Retry</button>
            </div>
          )}

          {!loading && !error && internships.length === 0 && (
            <p>No internships available.</p>
          )}

          <div className="internship-list">
            {!loading && !error &&
              internships.map((item) => (
                <article className="internship-card" key={item.id}>
                  <h3>{item.name}</h3>
                  <p>Company: {item.company}</p>
                  <p>Role: {item.role}</p>
                  <p>Status: {item.status}</p>
                </article>
              ))}
          </div>
        </section>

        <section>
          <h2>Apply for an Internship</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              maxLength={100}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              maxLength={254}
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <label htmlFor="internshipId">Select Internship</label>
            <select
              id="internshipId"
              name="internshipId"
              value={formData.internshipId}
              onChange={handleChange}
              required
            >
              <option value="">Choose an internship</option>
              {internships.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} - {item.company}
                </option>
              ))}
            </select>

            <label htmlFor="message">Why should we select you?</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              minLength={10}
              maxLength={1000}
              required
            />

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>

            {formMessage && (
              <p role="status" aria-live="polite">{formMessage}</p>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>Internship Board - Secure Application Portal</p>
      </footer>
    </div>
  );
}

export default App;


