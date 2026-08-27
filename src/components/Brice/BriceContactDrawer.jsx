import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import siteConfig from '../../config/siteConfig';
import './BriceContactDrawer.css';

export default function BriceContactDrawer({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ email: '', name: '', message: '' });
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill in all fields!');
      setSuccessMsg('');
      return;
    }
    setErrorMsg('');
    setSuccessMsg('Message sent successfully!');
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
    setFormData({ email: '', name: '', message: '' });
  };

  return (
    <>
      {/* Background Overlay */}
      <div
        className={`contact_back ${isOpen ? 'cbactive' : ''}`}
        onClick={onClose}
      />

      {/* Slide-out Contact Drawer */}
      <div className={`contact ${isOpen ? 'cactive' : ''}`}>
        {/* Return Button */}
        <div className="retour" onClick={onClose}>
          <img src="/img/back.svg" alt="Return" />
          <p>Return</p>
        </div>

        {/* Direct Contact Header */}
        <div className="num">
          <h2>Contact</h2>
          <a href={`mailto:${siteConfig.email}`}>
            <h3>{siteConfig.email}</h3>
          </a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
            <h3>WhatsApp Direct</h3>
          </a>
        </div>

        {/* Form */}
        <form id="form" onSubmit={handleSubmit}>
          <p className={`cour c1 ${formData.email.length > 0 ? 'tactive' : ''}`}>Your email</p>
          <div className="input_group">
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <p className={`cour c2 ${formData.name.length > 0 ? 'tactive' : ''}`}>Your full name</p>
          <div className="input_group">
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <p className={`cour c3 ${formData.message.length > 0 ? 'tactive' : ''}`}>Your project</p>
          <div className="input_group">
            <textarea
              name="message"
              placeholder="How can I help you?"
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          {errorMsg && <p id="err">{errorMsg}</p>}
          {successMsg && <p id="succ">{successMsg}</p>}

          <div className="input_group">
            <button type="submit">Send</button>
          </div>
        </form>

        {/* Social Icons in Drawer */}
        <div className="reseaux">
          <a className="rleft" href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <img src="/img/ln.svg" alt="LinkedIn" />
          </a>
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <img src="/img/in.svg" alt="Instagram" />
          </a>
          <a className="rleft" href={siteConfig.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <img src="/img/wa.svg" alt="WhatsApp" />
          </a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <img src="/img/yt.svg" alt="GitHub" />
          </a>
        </div>
      </div>
    </>
  );
}
