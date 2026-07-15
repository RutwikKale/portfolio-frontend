import { useState } from "react";
import API from "../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/contactmessage", form);

      alert("Message sent successfully 🚀");

      setForm({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.log(error);
      alert("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "20px"
      }}
    >
      <div
        style={{
          display: "flex",
          width: "900px",
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        {/* LEFT IMAGE SECTION */}
        <div style={{ flex: 1 }}>
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="contact"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        </div>

        {/* RIGHT FORM SECTION */}
        <div style={{ flex: 1, padding: "30px" }}>
          <h2 style={{ marginBottom: "20px" }}>
            Get In Touch 📩
          </h2>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px"
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              style={inputStyle}
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              style={inputStyle}
              required
            />

            <textarea
              placeholder="Your Message"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              style={{ ...inputStyle, height: "120px" }}
              required
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px",
                background: loading ? "gray" : "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px"
              }}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px"
};

export default Contact;