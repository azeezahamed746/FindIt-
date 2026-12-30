
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "./api";
import "./App.css";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loadingItem, setLoadingItem] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    API.get(`/items/${id}`)
      .then((response) => setItem(response.data))
      .catch((error) => {
        console.error("Unable to load item:", error);
        setItem(null);
      })
      .finally(() => setLoadingItem(false));
  }, [id]);

  if (loadingItem) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Loading item...</h2>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Item Not Found</h2>
          <Link to="/browse">Back to Browse Items</Link>
        </div>
      </div>
    );
  }

  const submitClaim = async (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await API.post(`/claims/${item._id}`, { message });
      setMessage("");
      navigate("/activity");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to submit your claim.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "650px" }}>
        <h1>{item.title}</h1>

        {item.image && (
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        )}

        <p><strong>Type:</strong> {item.type}</p>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p><strong>Date:</strong> {item.date}</p>
        <p><strong>Description:</strong> {item.description}</p>
        <p><strong>Reported by:</strong> {item.reportedBy}</p>

        <hr />

        <h2>Submit a Claim Request</h2>
        <p>If this item belongs to you, explain how you can identify it.</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <form onSubmit={submitClaim}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe identifying details to help verify your claim..."
            required
          />

          <button type="submit">Submit Claim</button>
        </form>

        <p><Link to="/browse">Back to Browse Items</Link></p>
      </div>
    </div>
  );
}

export default ItemDetails;
