import { Link } from "react-router";
import { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const handleDataChange = (domEvent) => {
    const { name, value } = domEvent.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <main>
      <h1 style={{ textAlign: "center" }}>Let's talk</h1>
      <form className="feedback-page">
        <p>Please share your thoughts with us! We'd love to hear from you.</p>

        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          placeholder="ex: John Smith"
          onChange={handleDataChange}
          required={true}
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          placeholder="ex: john.smith@example.com"
          onChange={handleDataChange}
          required={true}
        />

        <label htmlFor="feedback">Feedback:</label>
        <textarea
          id="feedback"
          name="feedback"
          placeholder="Insert feedback here"
          rows="5"
          maxLength="200"
          required={true}
          value={formData.feedback}
          onChange={handleDataChange}
        ></textarea>

        <button type="submit">Submit</button>

      </form>
    </main>
  );
}

export default ContactPage;
