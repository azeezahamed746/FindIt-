
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "./api";
import "./App.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [authorized, setAuthorized] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("finditCurrentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "admin") {
      navigate("/admin-login");
      return;
    }

    setAuthorized(true);

    Promise.all([
      API.get("/admin/items"),
      API.get("/admin/claims"),
    ])
      .then(([itemsResponse, claimsResponse]) => {
        setItems(itemsResponse.data);
        setClaims(claimsResponse.data);
      })
      .catch((error) => {
        console.error("Unable to load admin data:", error);
        setErrorMessage(error.response?.data?.message || "Unable to load admin data.");
      });
  }, [navigate]);

  const updateClaim = async (claimId, newStatus) => {
    try {
      const response = await API.patch(`/admin/claims/${claimId}`, {
        status: newStatus,
      });
      setClaims((previous) =>
        previous.map((claim) =>
          claim._id === claimId ? response.data.claim : claim
        )
      );
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to update claim.");
    }
  };

  const logout = () => {
    localStorage.removeItem("finditCurrentUser");
    localStorage.removeItem("finditToken");
    navigate("/admin-login");
  };

  if (!authorized) {
    return null;
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "950px" }}>
        <h1>Admin Dashboard</h1>
        <p>Manage FindIt reports and student claim requests.</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <button onClick={logout}>Admin Logout</button>

        <h2>Overview</h2>

        <div style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          gap: "15px"
        }}>
          <div>
            <h2>{items.length}</h2>
            <p>Total Reports</p>
          </div>

          <div>
            <h2>{claims.length}</h2>
            <p>Total Claims</p>
          </div>

          <div>
            <h2>{claims.filter(c => c.status === "Pending").length}</h2>
            <p>Pending Claims</p>
          </div>
        </div>

        <hr />

        <h2>Reported Items</h2>

        {items.length === 0 ? (
          <p>No reports available.</p>
        ) : (
          items.map((item) => (
            <div key={item._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              <h3>{item.title}</h3>
              <p>Type: {item.type}</p>
              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Reported by: {item.reportedBy}</p>
            </div>
          ))
        )}

        <hr />

        <h2>Student Claim Requests</h2>

        {claims.length === 0 ? (
          <p>No claim requests yet.</p>
        ) : (
          claims.map((claim) => (
            <div key={claim._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              textAlign: "left"
            }}>
              <h3>{claim.itemTitle}</h3>

              <p>Student: {claim.claimantName}</p>
              <p>Email: {claim.claimantEmail}</p>
              <p>Message: {claim.message}</p>
              <p>Status: <strong>{claim.status}</strong></p>

              {claim.status === "Pending" && (
                <div style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap"
                }}>
                  <button onClick={() => updateClaim(claim._id, "Approved")}>
                    Approve
                  </button>

                  <button onClick={() => updateClaim(claim._id, "Rejected")}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}

        <p><Link to="/">Back to Home</Link></p>
      </div>
    </div>
  );
}

export default AdminDashboard;
