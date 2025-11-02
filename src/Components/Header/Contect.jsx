import React from 'react';
// import './Contect.css';

export const Contect = () => {

  const submit = (e) => {
    e.preventDefault(); // Prevent page reload
    alert("✅ Message submitted successfully!");
  };



  return (
    <div className="contact-container">
      <div className="contact-left">
        <img 
          src="https://images.unsplash.com/photo-1563906267088-b029e7101114?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" 
          alt="contact" 
          className="contact-img"
        />
      </div>

      <div className="contact-right">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Whether you have a question about our products or need support, our team is ready to help.</p>

        <form className="contact-form" onSubmit={submit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="5" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <p><strong>📞 Phone:</strong> +91 98765 43210</p>
          <p><strong>📧 Email:</strong> support@example.com</p>
          <p><strong>📍 Address:</strong> 123, React Street, Mumbai, India</p>
        </div>
      </div>
    </div>
  );
};


