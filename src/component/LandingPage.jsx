import React from "react";

export default function Landing() {
  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <h2 className="hero-title">Cancer Awareness & Support</h2>
          <p className="hero-sub">
            Awareness and community make a difference. Learn, support and join hands with survivors,
            caregivers and volunteers. Small steps — regular checkups, open conversations —
            can save lives.
          </p>

          <ul className="features">
            <li>Free resources & guides</li>
            <li>Support groups & helplines</li>
            <li>Donation & volunteering options</li>
          </ul>

          <div className="hero-cta">
            <a className="btn primary" href="#contact">Get Involved</a>
            <a className="btn ghost" href="#quotes">Read A Quote</a>
          </div>
        </div>

        <div className="hero-image">
          {/* Suggested unsplash banner, replace if you want */}
          <img
            src="https://img.freepik.com/free-photo/woman-with-skin-cancer-talking-with-her-doctor_23-2148988499.jpg?t=st=1765094090~exp=1765097690~hmac=ef14935690798c93c557b5989967d366655bd5f5db41d77d642a5158c7e3c799&w=1480"
            alt="Cancer awareness banner"
          />
        </div>
      </div>
    </section>
  );
}
