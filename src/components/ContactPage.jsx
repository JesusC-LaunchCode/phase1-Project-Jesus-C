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
{/*Using web3forms.com to handle taking the users input and sending an email with the user input.*/}
  const [result, setResult] = useState("");
  const [isResultVisible, setIsResultVisible] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "08b979d4-bfec-4d99-b188-eff1d39cc86e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResult(data.success ? "Success" : "Error");
    setIsResultVisible(true);
  };

  return (
    <main>
      <h1 style={{ textAlign: "center" }}>Let's talk</h1>
      <form className="feedback-page" onSubmit={handleSubmit}>
        <span className="feddback-text">
          Please share your thoughts with us!
        </span>
        <span className="feddback-text">We'd love to hear from you.</span>
        <label className="input-data" htmlFor="name">
          Name:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          placeholder="ex: John Smith"
          onChange={handleDataChange}
          required={true}
        />

        <label className="input-data" htmlFor="email">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          placeholder="ex: john.smith@example.com"
          onChange={handleDataChange}
          required={true}
        />

        <label className="input-data" htmlFor="feedback">
          Feedback:
        </label>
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
      {isResultVisible ? (
        result == "Success" ? (
          <p style={{ textAlign: "center" }}>Message sent successfully!</p>
        ) : (
          <p style={{ textAlign: "center" }}>Failed to send message.</p>
        )
      ) : null}
    </main>
  );
}

export default ContactPage;
