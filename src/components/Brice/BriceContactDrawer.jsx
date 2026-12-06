import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import siteConfig from '../../config/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import './BriceContactDrawer.css';

export default function BriceContactDrawer({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ email: '', name: '', message: '' });
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg(t.contact.errEmpty);
      setSuccessMsg('');
      return;
    }

    setIsSending(true);
    setErrorMsg('');
    setSuccessMsg('');

    const payload = JSON.stringify({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      _subject: `New Portfolio Inquiry from ${formData.name}`,
      _captcha: 'false',
    });

    const requestPromise = fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: payload,
    }).then(async (res) => {
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Request failed');
      }
      return data;
    });

    try {
      // Optimistic 450ms cap: catches immediate network/validation errors while avoiding 10-30s SMTP wait
      let settledEarly = false;
      await Promise.race([
        requestPromise.then(() => {
          settledEarly = true;
        }),
        new Promise((resolve) => setTimeout(resolve, 450)),
      ]);

      setSuccessMsg(t.contact.success);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
      });
      setFormData({ email: '', name: '', message: '' });
      setIsSending(false);

      if (!settledEarly) {
        requestPromise.catch((err) => {
          setSuccessMsg('');
          setErrorMsg(err?.message && err.message !== 'Request failed' ? err.message : t.contact.errSend);
        });
      }
    } catch (err) {
      setErrorMsg(err?.message && err.message !== 'Request failed' ? err.message : t.contact.errSend);
      setIsSending(false);
    }
  };

  return (
    <>
      <div
        className={`contact_back ${isOpen ? 'cbactive' : ''}`}
        onClick={onClose}
      />

      <div className={`contact ${isOpen ? 'cactive' : ''}`}>
        <div className="retour" onClick={onClose}>
          <img src="/img/back.svg" alt={t.contact.returnBtn} />
          <p>{t.contact.returnBtn}</p>
        </div>

        <div className="num">
          <h2>{t.contact.heading}</h2>
          <a href={`mailto:${siteConfig.email}`}>
            <h3>{siteConfig.email}</h3>
          </a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
            <h3>{t.contact.whatsapp}</h3>
          </a>
        </div>

        <form id="form" onSubmit={handleSubmit}>
          <p className={`cour c1 ${formData.email.length > 0 ? 'tactive' : ''}`}>{t.contact.emailLabel}</p>
          <div className="input_group">
            <input
              type="email"
              name="email"
              placeholder={t.contact.emailPlaceholder}
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <p className={`cour c2 ${formData.name.length > 0 ? 'tactive' : ''}`}>{t.contact.nameLabel}</p>
          <div className="input_group">
            <input
              type="text"
              name="name"
              placeholder={t.contact.namePlaceholder}
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <p className={`cour c3 ${formData.message.length > 0 ? 'tactive' : ''}`}>{t.contact.projectLabel}</p>
          <div className="input_group">
            <textarea
              name="message"
              placeholder={t.contact.projectPlaceholder}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          {errorMsg && <p id="err">{errorMsg}</p>}
          {successMsg && <p id="succ">{successMsg}</p>}

          <div className="input_group">
            <button type="submit" disabled={isSending}>
              {isSending ? t.contact.sending : t.contact.send}
            </button>
          </div>
        </form>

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
            <img src="/img/gh.svg" alt="GitHub" />
          </a>
        </div>
      </div>
    </>
  );
}
