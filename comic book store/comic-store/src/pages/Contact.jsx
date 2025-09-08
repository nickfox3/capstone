import React from "react";
import "../assets/Contact.css";
import heroImg from "../assets/comic-hero.png"; // make sure you have this image

function Contact() {
  return (
    <div className="comic-panel-wrapper">
      <div className="comic-panel intro-panel">
        <h1>📣 Contact Us</h1>
        <p>We’d love to hear from you! Reach out using the form below or swing by our lair!</p>
      </div>

      <div className="comic-panel hero-panel">
        <img src={heroImg} alt="Comic Hero" className="hero-img" />
        <p className="caption">"Need help? I'm just a message away!"</p>
      </div>

      <div className="comic-panel speech-bubble">
        <p>"“You’re going to make a difference. A lot of times it won’t be huge, it won’t be visible even. But it will matter just the same.” 
          – James Gordon"
          <p>"It's not who I am underneath, but what I do that defines me.
          - "Batman"</p>
        
          "With great power comes great responsibility."
          - Uncle Ben "Spiderman"
          </p>
      </div>

      <div className="comic-panel form-panel">
        <form className="contact-form">
          <label>
            Name:
            <input type="text" placeholder="Your Name" required />
          </label>

          <label>
            Email:
            <input type="email" placeholder="Your Email" required />
          </label>

          <label>
            Message:
            <textarea placeholder="Write your message here..." required></textarea>
          </label>

          <button type="submit">Send Message 🦸</button>
        </form>
      </div>

      <div className="comic-panel location-panel">
        <h2>📍 Store Location</h2>
        <p>123 Comic Lane</p>
        <p>New York, NY 10001</p>
        <p>Email: support@comicverse.com</p>
        <p>Phone: (123) 456-7890</p>
      </div>
    </div>
  );
}

export default Contact;
