import { useState } from "react";
import { FaLaptopCode, FaUsers, FaTrophy, FaLightbulb } from "react-icons/fa";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    admissionNo: "",
    gradeClass: "",
    email: "",
    whatsapp: "",
    devices: [],
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        const devices = checked
          ? [...prev.devices, value]
          : prev.devices.filter((device) => device !== value);
        return { ...prev, devices };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://api.bccs.lk/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Form submitted successfully!");
        setFormData({
          fullName: "",
          admissionNo: "",
          gradeClass: "",
          email: "",
          whatsapp: "",
          devices: [],
          reason: "",
        });
      } else {
        alert("❌ Error submitting form");
      }
    } catch (error) {
      alert("⚠️ Could not connect to server");
    }
  };

  return (
    <div className="App">
      <header className="hero">
        <h1>Bandaranayake College Computer Society</h1>
        <h2>New Members' Intake 2026 – Join the Future of Tech</h2>
      </header>

      <section className="about">
        <p>
          Are you ready to unlock your potential and dive into the world of
          technology? The Bandaranayake College Computer Society is the driving
          force behind our school's official website, Facebook, and Instagram
          pages, as well as the masterminds behind all our successful tech
          events!
        </p>
        <h2>Explore Opportunities in:</h2>
        <div className="cards">
          <div className="card">
            <FaLightbulb /> <p>Graphic Designing</p>
          </div>
          <div className="card">
            <FaLaptopCode /> <p>Video Editing</p>
          </div>
          <div className="card">
            <FaTrophy /> <p>Programming</p>
          </div>
          <div className="card">
            <FaUsers /> <p>Social Media Management</p>
          </div>
          <div className="card">
            <FaLightbulb /> <p>Hardware Skills</p>
          </div>
        </div>
        <p>and much more in the world of technology...</p>
        <p>
          Join us at the Bandaranayake College Computer Society and unlock a
          world of opportunities! From exciting competitions and hands-on
          experiences to skill-building activities and more, we offer endless
          possibilities to enhance your journey in technology.
        </p>
      </section>

      <section className="form-section">
        <div className="form-card">
          <h2>Join Us</h2>
          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="L.M.Dasun Perera"
              required
            />

            <label>School Admission Number</label>
            <input
              type="text"
              name="admissionNo"
              value={formData.admissionNo}
              onChange={handleChange}
              required
              placeholder="35xxx"
            />

            <label>Class in 2025</label>
            <select
              name="gradeClass"
              value={formData.gradeClass}
              onChange={handleChange}
              required
            >
              <option value="">Select...</option>
              {[
                "12 - A","12 - B","12 - C","12 - D","12 - E","12 - F","12 - G",
                "12 - H","12 - I","12 - J","12 - K","12 - L","12 - M","12 - N",
                "12 - O","12 - P","12 - Q","12 - R","12 - S","12 - T","12 - U",
                "12 - V","12 - W"
              ].map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>

            <label>Email Address</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="name@gmail.com"
            />

            <label>Whatsapp Number</label>
            <input
              type="text"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              required
              placeholder="07x xxx xxxx"
            />

            <label>Which devices do you currently use?</label>
            <div className="checkboxes">
              {[
                "Smart Phone",
                "Laptop",
                "Desktop Computer",
                "Tablet",
                "Raspberry Pi, Arduino etc",
                "Digital Camera",
              ].map((device) => (
                <label key={device}>
                  <input
                    type="checkbox"
                    name="devices"
                    value={device}
                    checked={formData.devices.includes(device)}
                    onChange={handleChange}
                  />
                  {device}
                </label>
              ))}
            </div>

            <label>Why do you want to join?</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      </section>

      <footer>
        <p>© 2025 Bandaranayake College Computer Society</p>
      </footer>
    </div>
  );
}

export default App;
