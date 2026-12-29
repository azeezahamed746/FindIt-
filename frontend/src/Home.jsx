
import { useState, useEffect } from "react";
import {
  Search, MapPin, Clock, Package, ArrowRight, ShieldCheck,
  GraduationCap, PlusCircle, Smartphone, KeyRound, Headphones,
  Menu, X, CheckCircle, Bell, LayoutDashboard, ClipboardList
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "./api";
import "./App.css";

const sampleItems = [
  { id: 1, name: "Black Wireless Headphones", category: "Electronics", location: "Central Library", date: "Dec 26, 2026", type: "Found", icon: Headphones },
  { id: 2, name: "Student ID Card", category: "ID Cards", location: "Main Block", date: "Dec 25, 2026", type: "Found", icon: KeyRound },
  { id: 3, name: "Blue Water Bottle", category: "Accessories", location: "College Canteen", date: "Dec 24, 2026", type: "Lost", icon: Package },
  { id: 4, name: "Scientific Calculator", category: "Electronics", location: "Computer Lab", date: "Dec 24, 2026", type: "Lost", icon: Smartphone },
];

function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [items, setItems] = useState(sampleItems);

  useEffect(() => {
    API.get("/items")
      .then((response) => {
        const reportedItems = response.data.map((item) => ({
          id: item._id,
          name: item.title,
          category: item.category,
          location: item.location,
          date: item.date,
          type: item.type,
          image: item.image,
          icon: Package,
        }));

        setItems([...reportedItems, ...sampleItems]);
      })
      .catch((error) => {
        console.error("Error loading reported items:", error);
      });
  }, []);

  const currentUser = JSON.parse(
    localStorage.getItem("finditCurrentUser") || "null"
  );

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      (item.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.location || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.category || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || item.type === filter;
    return matchesSearch && matchesFilter;
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon"><Package size={23} /></span>
          <span>Find<span className="logo-blue">It</span></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#items" onClick={closeMenu}>Browse Items</a>
          <a href="#how" onClick={closeMenu}>How It Works</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </div>

        <div className="nav-actions">
          {currentUser ? (
            <Link to="/dashboard" className="login-btn">My Dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="login-btn">Log in</Link>
              <Link to="/register" className="primary-btn small-btn">Get Started</Link>
            </>
          )}
          <Link to="/admin-login" className="login-btn">Admin</Link>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <GraduationCap size={17} />
              YOUR CAMPUS, CONNECTED
            </div>

            <h1>Lost something?<br /><span>Let's find it.</span></h1>

            <p>
              A smarter way to reunite lost belongings with their owners.
              Report, search, and recover items within your college campus.
            </p>

            <div className="hero-buttons">
              <a href="#items" className="primary-btn">
                Find an Item <ArrowRight size={18} />
              </a>
              <Link to={currentUser ? "/report" : "/login"} className="secondary-btn">
                <PlusCircle size={18} /> Report an Item
              </Link>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={19} />
              <span>Made exclusively for your college community</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle"></div>
            <div className="main-package"><Package size={100} strokeWidth={1.2} /></div>

            <div className="floating-card card-one">
              <span className="float-icon green"><CheckCircle /></span>
              <div><strong>Item Found!</strong><small>Ready to be claimed</small></div>
            </div>

            <div className="floating-card card-two">
              <span className="float-icon blue"><Search /></span>
              <div><strong>Searching made easy</strong><small>Find what you lost</small></div>
            </div>

            <div className="floating-dot dot-one"></div>
            <div className="floating-dot dot-two"></div>
          </div>
        </section>

        <section className="stats">
          <div><strong>24/7</strong><span>Accessible anytime</span></div>
          <div><strong>One Campus</strong><span>One connected community</span></div>
          <div><strong>100%</strong><span>Community focused</span></div>
        </section>

        {/* DIRECT PAGE NAVIGATION */}
        <section className="report-section" id="pages">
          <div className="section-heading">
            <span className="section-tag">QUICK NAVIGATION</span>
            <h2>Explore FindIt</h2>
            <p>Access all the important sections of the platform from here.</p>
          </div>

          <div className="report-cards">
            <div className="report-card">
              <div className="report-icon"><Search size={27} /></div>
              <h3>Browse Items</h3>
              <p>Explore all reported lost and found items.</p>
              <Link to="/browse">Browse Now <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card">
              <div className="report-icon"><PlusCircle size={27} /></div>
              <h3>Report an Item</h3>
              <p>Submit details about something lost or found.</p>
              <Link to={currentUser ? "/report" : "/login"}>Report Now <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card">
              <div className="report-icon"><LayoutDashboard size={27} /></div>
              <h3>Student Dashboard</h3>
              <p>Access your personal FindIt dashboard.</p>
              <Link to={currentUser ? "/dashboard" : "/login"}>Open Dashboard <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card">
              <div className="report-icon"><ClipboardList size={27} /></div>
              <h3>My Activity</h3>
              <p>Track your reports and claim requests.</p>
              <Link to={currentUser ? "/activity" : "/login"}>View Activity <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card">
              <div className="report-icon"><Bell size={27} /></div>
              <h3>Notifications</h3>
              <p>Check updates about your submitted claims.</p>
              <Link to={currentUser ? "/notifications" : "/login"}>View Notifications <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card">
              <div className="report-icon"><ShieldCheck size={27} /></div>
              <h3>Admin Portal</h3>
              <p>Manage reported items and student claims.</p>
              <Link to="/admin-login">Admin Login <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="report-section" id="report">
          <div className="section-heading">
            <span className="section-tag">GET STARTED</span>
            <h2>How can we help you?</h2>
            <p>Choose what you want to do. We'll take it from there.</p>
          </div>

          <div className="report-cards">
            <div className="report-card lost-card">
              <div className="report-icon"><Search size={27} /></div>
              <h3>I lost something</h3>
              <p>Tell us what you lost and where you last remember seeing it.</p>
              <Link to={currentUser ? "/report" : "/login"}>Report Lost Item <ArrowRight size={17} /></Link>
            </div>

            <div className="report-card found-card">
              <div className="report-icon"><Package size={27} /></div>
              <h3>I found something</h3>
              <p>Help someone recover their belongings by reporting a found item.</p>
              <Link to={currentUser ? "/report" : "/login"}>Report Found Item <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="items-section" id="items">
          <div className="items-heading">
            <div>
              <span className="section-tag">RECENT REPORTS</span>
              <h2>Explore campus items</h2>
              <p>Browse the latest lost and found reports.</p>
            </div>
            <Link to="/browse" className="view-btn">View all <ArrowRight size={17} /></Link>
          </div>

          <div className="search-area">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search item, category or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-buttons">
              {["All", "Lost", "Found"].map((value) => (
                <button
                  key={value}
                  className={filter === value ? "active-filter" : ""}
                  onClick={() => setFilter(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="items-grid">
            {filteredItems.map((item) => {
              const ItemIcon = item.icon || Package;

              return (
                <div className="item-card" key={item.id}>
                  <div className="item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} style={{
                        width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px"
                      }} />
                    ) : (
                      <ItemIcon size={55} strokeWidth={1.3} />
                    )}

                    <span className={item.type === "Lost" ? "lost-label" : "found-label"}>
                      {item.type}
                    </span>
                  </div>

                  <div className="item-info">
                    <span className="item-category">{item.category}</span>
                    <h3>{item.name}</h3>

                    <div className="item-meta">
                      <span><MapPin size={15} />{item.location}</span>
                      <span><Clock size={15} />{item.date}</span>
                    </div>

                    <Link to="/browse" className="details-link">
                      View Details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="empty-state">
              <Search size={35} />
              <h3>No matching items found</h3>
              <p>Try searching with a different keyword.</p>
            </div>
          )}
        </section>

        <section className="how-section" id="how">
          <div className="section-heading">
            <span className="section-tag">SIMPLE PROCESS</span>
            <h2>Three steps to reunite</h2>
            <p>Recovering lost belongings doesn't have to be complicated.</p>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">01</div>
              <Search size={29} />
              <h3>Search or Report</h3>
              <p>Search existing reports or submit details about your lost item.</p>
            </div>

            <div className="step">
              <div className="step-number">02</div>
              <CheckCircle size={29} />
              <h3>Identify the Item</h3>
              <p>Check the item's details and contact the appropriate person.</p>
            </div>

            <div className="step">
              <div className="step-number">03</div>
              <Package size={29} />
              <h3>Get It Back</h3>
              <p>Verify ownership and arrange a safe handover on campus.</p>
            </div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <div>
            <span className="section-tag">JOIN YOUR CAMPUS</span>
            <h2>Every lost item deserves a second chance.</h2>
            <p>Be part of a community that helps things find their way home.</p>
          </div>
          <Link to="/register" className="primary-btn">
            Join FindIt <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">
          <span className="logo-icon"><Package size={21} /></span>
          <span>Find<span className="logo-blue">It</span></span>
        </a>

        <p>Making campus a little more connected.</p>
        <span>© 2026 FindIt. College Lost & Found System.</span>
      </footer>
    </div>
  );
}

export default Home;
