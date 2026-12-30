
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "./api";
import "./App.css";

function ReportItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    type: "Lost",
    description: "",
    location: "",
    date: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!user || !localStorage.getItem("finditToken")) {
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      await API.post("/items", {
        ...form,
        image: image || "",
      });

      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to report item. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Report an Item</h1>
        <p>Help the campus community find lost belongings.</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Report Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="Lost">I Lost Something</option>
            <option value="Found">I Found Something</option>
          </select>

          <label>Item Name</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Black Wallet"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option>Electronics</option>
            <option>Books & Stationery</option>
            <option>Accessories</option>
            <option>Documents</option>
            <option>Clothing</option>
            <option>Other</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the item..."
            required
          />

          <label>Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Where was it lost or found?"
            required
          />

          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <label>Upload Item Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];

              if (file) {
                const reader = new FileReader();

                reader.onloadend = () => setImage(reader.result);
                reader.readAsDataURL(file);
              } else {
                setImage(null);
              }
            }}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>

        <p>
          <Link to="/dashboard">Back to Dashboard</Link>
        </p>
      </div>
    </div>
  );
}

export default ReportItem;
