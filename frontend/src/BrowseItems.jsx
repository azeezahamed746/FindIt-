
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "./api";
import findMatches from "./Matching";
import "./App.css";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await API.get("/items");

        // Convert MongoDB IDs into the id format used by the existing UI.
        const savedItems = response.data.map((item) => ({
          ...item,
          id: item._id,
        }));

        setItems(savedItems);
        setMatches(findMatches(savedItems));
      } catch (error) {
        console.error("Error fetching items:", error);
        setErrorMessage("Unable to load items. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      (item.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.category || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.location || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: "900px" }}>
        <h1>Browse Items</h1>
        <p>Explore lost and found items reported by students.</p>
        {errorMessage && (
          <p className="feedback-message" role="alert">{errorMessage}</p>
        )}

        {/* Possible Matches Section */}
        <div
          style={{
            background: "#eef6ff",
            padding: "18px",
            borderRadius: "12px",
            marginBottom: "25px",
          }}
        >
          <h2>Possible Lost & Found Matches</h2>
          <p>FindIt automatically compares Lost and Found reports.</p>

          {loading ? (
            <p>Finding possible matches...</p>
          ) : matches.length === 0 ? (
            <p>No possible matches found yet.</p>
          ) : (
            matches.map((match, index) => (
              <div
                key={index}
                style={{
                  background: "white",
                  padding: "15px",
                  borderRadius: "10px",
                  marginTop: "12px",
                  border: "1px solid #d5e5f5",
                }}
              >
                <h3>Possible Match #{index + 1}</h3>

                <p>
                  <strong>Lost Item:</strong> {match.lostItem.title}
                </p>

                <p>
                  <strong>Found Item:</strong> {match.foundItem.title}
                </p>

                <p>
                  <strong>Category:</strong> {match.lostItem.category}
                </p>

                <p>
                  <strong>Similarity Score:</strong> {match.score}%
                </p>

                <Link to={`/item/${match.lostItem.id}`}>
                  View Lost Report
                </Link>
                {" | "}
                <Link to={`/item/${match.foundItem.id}`}>
                  View Found Report
                </Link>
              </div>
            ))
          )}
        </div>

        <input
          type="text"
          placeholder="Search by item, category or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Items</option>
          <option value="Lost">Lost Items</option>
          <option value="Found">Found Items</option>
        </select>

        <h3>{filteredItems.length} Items Found</h3>

        {loading ? (
          <p>Loading items...</p>
        ) : filteredItems.length === 0 ? (
          <p>No items found. Try another search.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  padding: "15px",
                  textAlign: "left",
                }}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                )}

                <h3>{item.title}</h3>

                <Link to={`/item/${item.id}`}>
                  View Details & Claim
                </Link>

                <p>
                  <strong>Status:</strong> {item.type}
                </p>

                <p>
                  <strong>Category:</strong> {item.category}
                </p>

                <p>
                  <strong>Location:</strong> {item.location}
                </p>

                <p>{item.description}</p>

                <small>Reported by: {item.reportedBy}</small>
              </div>
            ))}
          </div>
        )}

        <p><Link to="/">Back to Home</Link></p>
        <p><Link to="/dashboard">Dashboard</Link></p>
      </div>
    </div>
  );
}

export default BrowseItems;
