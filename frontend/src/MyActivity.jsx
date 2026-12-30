
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "./api";
import "./App.css";

function MyActivity() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [claims, setClaims] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!currentUser) {
      navigate("/login");
      return;
    }

    setUser(currentUser);

    Promise.all([
      API.get("/items/my/reports"),
      API.get("/claims/my"),
    ])
      .then(([itemsResponse, claimsResponse]) => {
        setReports(itemsResponse.data);
        setClaims(claimsResponse.data);
      })
      .catch((error) => {
        console.error("Unable to load activity:", error);
        setErrorMessage(error.response?.data?.message || "Unable to load your activity.");
      });
  }, [navigate]);

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return { color: "green", fontWeight: "bold" };
    }

    if (status === "Rejected") {
      return { color: "red", fontWeight: "bold" };
    }

    return { color: "#d97706", fontWeight: "bold" };
  };

  if (!user) return null;

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "900px" }}>
        <h1>My Activity</h1>
        <p>Welcome, {user.name}!</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <div style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "15px"
        }}>
          <div>
            <h2>{reports.length}</h2>
            <p>My Reports</p>
          </div>

          <div>
            <h2>{claims.length}</h2>
            <p>My Claims</p>
          </div>

          <div>
            <h2>{claims.filter(c => c.status === "Pending").length}</h2>
            <p>Pending</p>
          </div>
        </div>

        <hr />

        <h2>My Reported Items ({reports.length})</h2>

        {reports.length === 0 ? (
          <p>You haven't reported any items yet.</p>
        ) : (
          reports.map(item => (
            <div key={item._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "150px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />
              )}

              <h3>{item.title}</h3>
              <p>Type: {item.type}</p>
              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Date: {item.date}</p>
            </div>
          ))
        )}

        <hr />

        <h2>My Claim Requests ({claims.length})</h2>

        {claims.length === 0 ? (
          <p>You haven't submitted any claims yet.</p>
        ) : (
          claims.map(claim => (
            <div key={claim._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              <h3>{claim.itemTitle}</h3>

              <p>Your message: {claim.message}</p>

              <p>
                Status:{" "}
                <strong style={getStatusStyle(claim.status)}>
                  {claim.status}
                </strong>
              </p>

              {claim.status === "Pending" && (
                <p>Your claim is waiting for admin review.</p>
              )}

              {claim.status === "Approved" && (
                <p>Your claim has been approved by the admin.</p>
              )}

              {claim.status === "Rejected" && (
                <p>Your claim was not approved by the admin.</p>
              )}
            </div>
          ))
        )}

        <hr />

        <p><Link to="/dashboard">Back to Dashboard</Link></p>
        <p><Link to="/browse">Browse Items</Link></p>
        <p><Link to="/notifications">View Notifications</Link></p>
      </div>
    </div>
  );
}

export default MyActivity;
