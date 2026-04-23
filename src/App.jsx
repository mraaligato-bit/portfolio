import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import profile from "./assets/profile.jpg";
import "./App.css";

import Works from "./pages/Works";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Wedding from "./pages/Wedding";

/* =========================
   HOME (Portfolio Main)
========================= */
function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="profile-box">

        {/* Clickable profile image */}
        <img
          src={profile}
          alt="profile"
          className="profile-img"
          onClick={() => navigate("/info")}
        />

        <p>Hi I'm</p>
        <h1>Roguel Angelo Aligato</h1>
        <p>Click my profile!</p>

      </div>
    </div>
  );
}

/* =========================
   INFO PAGE (Cards)
========================= */
function InfoPage() {
  const navigate = useNavigate();

  return (
    <div className="info-page">
      <h1>More About Me</h1>

      <div className="cards-container">

        <div className="card">
          <h2>About Me</h2>
          <p>.</p>
          <Link to="/about">
            <button className="btn">Read More</button>
          </Link>
        </div>

        <div className="card">
          <h2>My Works</h2>
          <p>Some of my projects here.</p>
          <Link to="/works">
            <button className="btn">See Works</button>
          </Link>
        </div>

        <div className="card">
          <h2>Contact</h2>
          <p>Email, socials, etc.</p>
          <Link to="/contact">
            <button className="btn">Contact Me</button>
          </Link>
        </div>

      </div>

      <button className="btn back-btn" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

/* =========================
   APP ROUTES
========================= */
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Wedding (default) */}
        <Route path="/" element={<Wedding />} />

        {/* Portfolio */}
        <Route path="/rg" element={<Home />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/works" element={<Works />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;