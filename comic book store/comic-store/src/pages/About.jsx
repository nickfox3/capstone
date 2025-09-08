import React from "react";
import "../assets/About.css";

function About() {
  return (
    <div className="about-container">
      <h1>About ComicVerse</h1>
      <p>
        Welcome to <strong>ComicVerse</strong> — your ultimate destination for
        rare, vintage, and new-age comics. We're passionate about storytelling,
        illustrations, and the culture that surrounds it.
      </p>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to preserve comic history while making it accessible
          for fans around the world. Whether you're a collector or casual
          reader, we’ve got something for you.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Team</h2>
        <p>
          We're a small group of comic book lovers, curators, and creators
          dedicated to curating the best collection and experience possible.
        </p>
      </section>

      <section className="about-section">
        <h2>Locations & History</h2>
        <p>
          ComicVerse was founded in 2020 in Austin, Texas. Since then, we've
          grown from a small pop-up into a beloved community of comic fans
          across the nation.
        </p>
      </section>
    </div>
  );
}

export default About;
