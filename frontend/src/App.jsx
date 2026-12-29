
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportItem from "./ReportItem.jsx";
import BrowseItems from "./BrowseItems.jsx";
import ItemDetails from "./ItemDetails.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import MyActivity from "./MyActivity.jsx";
import AdminLogin from "./AdminLogin.jsx";
import Notifications from "./Notifications.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/browse" element={<BrowseItems />} />
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/activity" element={<MyActivity />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
