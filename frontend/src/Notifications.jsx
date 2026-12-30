
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCircle, Clock } from "lucide-react";
import API from "./api";
import "./App.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const currentUser = JSON.parse(
    localStorage.getItem("finditCurrentUser") || "null"
  );

  useEffect(() => {
    if (!currentUser) return;

    API.get("/notifications")
      .then((response) => setNotifications(response.data))
      .catch((error) => {
        console.error("Unable to load notifications:", error);
      });
  }, [currentUser?.email]);

  const markAsRead = async (id) => {
    try {
      await API.patch(`/notifications/${id}/read`);
      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === id
            ? { ...notification, read: true }
            : notification
        )
      );
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to mark notification as read.");
    }
  };

  const markAllAsRead = async () => {
    try {
      await API.patch("/notifications/read-all");
      setNotifications((previous) =>
        previous.map((notification) => ({ ...notification, read: true }))
      );
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to mark notifications as read.");
    }
  };

  if (!currentUser) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Please log in to view notifications.</h2>
          <Link to="/login">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "750px" }}>
        <Bell size={35} />
        <h1>My Notifications</h1>
        <p>Stay updated about your lost and found reports.</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        <h3>
          {notifications.filter((item) => !item.read).length} Unread
          Notifications
        </h3>

        {notifications.some((notification) => !notification.read) && (
          <button onClick={markAllAsRead}>Mark All as Read</button>
        )}

        {notifications.length === 0 ? (
          <div style={{ padding: "30px" }}>
            <Bell size={40} />
            <h3>No notifications yet</h3>
            <p>Updates about your reports and claims will appear here.</p>
          </div>
        ) : (
          notifications
            .slice()
            .reverse()
            .map((notification) => (
              <div
                key={notification._id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "15px",
                  marginBottom: "12px",
                  textAlign: "left",
                  background: notification.read ? "#fff" : "#eef6ff"
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px"
                }}>
                  <strong>{notification.title}</strong>
                  {notification.read ? (
                    <CheckCircle color="green" size={20} />
                  ) : (
                    <Clock color="#2563eb" size={20} />
                  )}
                </div>

                <p>{notification.message}</p>

                <small>
                  {notification.createdAt
                    ? new Date(notification.createdAt).toLocaleString()
                    : ""}
                </small>

                {!notification.read && (
                  <div>
                    <button
                      onClick={() => markAsRead(notification._id)}
                      style={{ marginTop: "10px" }}
                    >
                      Mark as Read
                    </button>
                  </div>
                )}
              </div>
            ))
        )}

        <p><Link to="/dashboard">Back to Dashboard</Link></p>
        <p><Link to="/">Home</Link></p>
      </div>
    </div>
  );
}

export default Notifications;
