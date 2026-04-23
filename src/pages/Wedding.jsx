import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

export default function Wedding() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: 1,
    message: "",
  });

  const [musicOn, setMusicOn] = useState(true);
  const audioRef = useRef(null);

  const weddingDate = new Date("2026-09-17T00:00:00");
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = weddingDate - new Date();
      if (diff <= 0) return;

      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    alert("RSVP Sent 💌");
  };

  const toggleMusic = () => {
    setMusicOn(!musicOn);
    if (audioRef.current) {
      musicOn ? audioRef.current.pause() : audioRef.current.play();
    }
  };

  return (
    <div className="wedding-bg">

      {/* 🎵 MUSIC */}
      <audio ref={audioRef} autoPlay loop>
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_d0b5b8a7c6.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* 🎵 MUSIC BUTTON */}
      <button className="music-btn" onClick={toggleMusic}>
        {musicOn ? "🎵 Music On" : "🔇 Music Off"}
      </button>

      {/* 🌸 PETALS */}
      <div className="petals">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="petal">🌸</span>
        ))}
      </div>

      {/* RG */}
      <Link to="/rg" className="rg">
        RG
        <div className="rg-sub">Click here →</div>
      </Link>

      {/* TITLE */}
      <div className="top-title">
        <h1 className="arc-text">
          <span>W</span>edding Invitation
        </h1>
      </div>

      {/* NAMES */}
      <div className="center">
        <h2 className="title">
          Marie Borja Viceral <br /> & <br />
          Benigno Dungo Perez
        </h2>

        {/* VENUE */}
        <div className="venue">
          <p>📍 Funky Quarters</p>
          <p className="small">
            Brgy. Urbiztondo, San Juan, La Union
          </p>
        </div>

        {/* COUNTDOWN */}
        <div className="countdown">
          <div>{timeLeft.days || 0}d</div>
          <div>{timeLeft.hours || 0}h</div>
          <div>{timeLeft.minutes || 0}m</div>
          <div>{timeLeft.seconds || 0}s</div>
        </div>
      </div>

      {/* RSVP */}
      <div className="form">
        <h2>RSVP</h2>

        <form onSubmit={submit}>
          <input name="name" placeholder="Full Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />

          <select name="guests" onChange={handleChange}>
            {[1,2,3,4,5,6].map(n => (
              <option key={n} value={n}>{n} Guest(s)</option>
            ))}
          </select>

          <textarea name="message" placeholder="Message" onChange={handleChange} />

          <button>Send RSVP 💌</button>
        </form>
      </div>

      {/* STYLE */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;600&display=swap');

        .wedding-bg {
          min-height: 100vh;
          background: url("https://images.unsplash.com/photo-1519225421980-715cb0215aed") center/cover no-repeat;
          position: relative;
          color: white;
          text-align: center;
          padding: 40px;
          overflow: hidden;
        }

        /* MUSIC BTN */
        .music-btn {
          position: absolute;
          bottom: 20px;
          left: 20px;
          padding: 8px 12px;
          border: 1px solid white;
          background: transparent;
          color: white;
          cursor: pointer;
          z-index: 10;
        }

        /* PETALS */
        .petals {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .petal {
          position: absolute;
          font-size: 18px;
          animation: fall linear infinite;
          opacity: 0.7;
        }

        .petal:nth-child(odd){ left: 10%; animation-duration: 10s; }
        .petal:nth-child(even){ left: 80%; animation-duration: 12s; }

        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); }
          100% { transform: translateY(110vh) rotate(360deg); }
        }

        /* RG */
        .rg {
          position: absolute;
          top: 20px;
          right: 20px;
          border: 1px solid white;
          padding: 8px;
          color: white;
          text-decoration: none;
        }

        .rg-sub { font-size: 10px; opacity: 0.7; }

        /* TITLE */
        .arc-text {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
        }

        .arc-text span {
          font-size: 60px;
          font-family: 'Great Vibes';
        }

        /* NAME */
        .title {
          font-family: 'Great Vibes';
          font-size: 50px;
          margin-top: 30px;
        }

        /* VENUE */
        .venue {
          margin-top: 15px;
          opacity: 0.9;
        }

        .small { font-size: 12px; opacity: 0.7; }

        /* COUNTDOWN */
        .countdown {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-top: 20px;
        }

        /* FORM */
        .form {
          max-width: 350px;
          margin: 40px auto;
          background: rgba(0,0,0,0.5);
          padding: 20px;
          border-radius: 15px;
        }

        input, select, textarea {
          width: 100%;
          margin: 8px 0;
          padding: 10px;
          border: 1px solid white;
          background: transparent;
          color: white;
        }

        button {
          width: 100%;
          padding: 10px;
          border: 1px solid white;
          background: transparent;
          color: white;
          cursor: pointer;
        }

        button:hover {
          background: white;
          color: black;
        }
      `}</style>
    </div>
  );
}

