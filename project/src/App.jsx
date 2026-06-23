import { useState } from "react";
import "./App.css";

function App() {
  const [category, setCategory] = useState("Top Headlines");

  const newsData = {
    "Top Headlines": [
      {
        title: "India Launches New AI Education Program",
        desc: "Government introduces AI learning modules for college students.",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      },
      {
        title: "Cricket Championship Draws Huge Crowd",
        desc: "Fans celebrate thrilling last-over victory in final match.",
        image:
          "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e",
      },
      {
        title: "Tech Companies Reveal Future Gadgets",
        desc: "Smart wearable devices dominate this year's expo.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475",
      },
    ],

    Sports: [
      {
        title: "Football League Reaches Semi Finals",
        desc: "Exciting matches keep fans glued to screens.",
        image:
          "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
      },
      {
        title: "Olympic Preparations Begin",
        desc: "Athletes intensify training for upcoming events.",
        image:
          "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
      },
    ],

    Technology: [
      {
        title: "New Smartphone Released",
        desc: "The latest flagship phone offers AI-powered features.",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      },
      {
        title: "Cyber Security Awareness Rising",
        desc: "Experts advise stronger passwords and secure browsing.",
        image:
          "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
      },
    ],

    Entertainment: [
      {
        title: "Blockbuster Movie Breaks Records",
        desc: "The film earns massive box office collection worldwide.",
        image:
          "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
      },
      {
        title: "Music Festival Returns",
        desc: "Thousands gather for live performances and celebrations.",
        image:
          "https://images.unsplash.com/photo-1501386761578-eac5c94b800a",
      },
    ],
  };

  return (
    <div className="app">

      
      <nav className="navbar">
        <h1>THINKER'S PARADISE</h1>

        <div className="nav-links">
          <button onClick={() => setCategory("Top Headlines")}>
            Home
          </button>

          <button onClick={() => setCategory("Sports")}>
            Sports
          </button>

          <button onClick={() => setCategory("Technology")}>
            Technology
          </button>

          <button onClick={() => setCategory("Entertainment")}>
            Entertainment
          </button>
        </div>
      </nav>

      
      <section className="hero">
        <h2>{category}</h2>

        <p>
          Latest updates, trending stories and breaking headlines from around the world.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Search news..." />

          <button
            onClick={() => alert("Search feature for demo purpose only")}
          >
            Search
          </button>
        </div>
      </section>

      
      <section className="news-container">
        {newsData[category].map((news, index) => (
          <div className="news-card" key={index}>
            <img src={news.image} alt="news" />

            <div className="news-content">
              <h3>{news.title}</h3>

              <p>{news.desc}</p>

              <button onClick={() =>alert("Opening full article feature coming soon!")}>
                Read More
              </button>
            </div>
          </div>
        ))}
      </section>

      
      <footer className="footer">
        <p>© 2026 ABESEC NEWS | Frontend Project for Practical Exam</p>
      </footer>
    </div>
  );
}

export default App;