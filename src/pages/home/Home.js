import React from "react";
import { FaTasks, FaUsers, FaChartLine } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>Project Management Tool</h1>
        <p>
          Streamline your software development workflow with task tracking,
          collaboration, and reporting.
        </p>
        <Link to="/create">
          <button className="btn">Get Started</button>
        </Link>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <FaTasks className="icon" />
          <h2>Task Tracking</h2>
          <p>
            Assign, track, and monitor tasks in real-time for better project
            visibility.
          </p>
        </div>

        <div className="feature-card">
          <FaUsers className="icon" />
          <h2>Collaboration</h2>
          <p>
            Communicate seamlessly with integrated comments and task-specific
            discussions.
          </p>
        </div>

        <div className="feature-card">
          <FaChartLine className="icon" />
          <h2>Progress Reports</h2>
          <p>
            Generate insightful reports to keep projects on schedule and on
            target.
          </p>
        </div>
      </section>
    </div>
  );
}
