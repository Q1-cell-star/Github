import React, { useState } from 'react';
import { isPlaceholderLink, siteConfig } from '../data/siteConfig';
import { ArrowRightIcon, CheckIcon } from './Icons';

export function Contact({ t }) {
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'error'

  const handleCopyEmail = async () => {
    const email = siteConfig.studentPlaceholder.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopyState('copied');
        setTimeout(() => setCopyState('idle'), 2400);
        return;
      }

      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);

      setCopyState(copied ? 'copied' : 'error');
      setTimeout(() => setCopyState('idle'), 2800);
    } catch {
      setCopyState('error');
      setTimeout(() => setCopyState('idle'), 2800);
    }
  };

  const githubIsPlaceholder = isPlaceholderLink(siteConfig.links.github);
  const linkedinIsPlaceholder = isPlaceholderLink(siteConfig.links.linkedin);

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-lead">{t.contact.lead}</p>
        </header>

        <div className="contact-box">
          <div>
            <span className="badge badge--placeholder">{t.contact.emailLabel}</span>
            <p className="contact-email-value">{siteConfig.studentPlaceholder.email}</p>
            <div className="contact-actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleCopyEmail}
              >
                {copyState === 'copied' ? <CheckIcon /> : null}
                <span>
                  {copyState === 'copied'
                    ? t.contact.copiedBtn
                    : copyState === 'error'
                      ? t.contact.copyError
                      : t.contact.copyBtn}
                </span>
              </button>
              <a
                href={`mailto:${siteConfig.studentPlaceholder.email}`}
                className="btn btn--secondary"
              >
                {t.contact.mailtoBtn}
              </a>
            </div>
            <p className="contact-notice">{t.contact.notice}</p>
          </div>

          <div>
            <span className="badge badge--neutral">{t.contact.linksLabel}</span>
            <div className="contact-links-grid">
              {githubIsPlaceholder ? (
                <div className="contact-link-item contact-link-item--placeholder" aria-disabled="true">
                  <span>GitHub (Placeholder)</span>
                  <span className="badge badge--neutral">{t.contact.placeholderLinkTag}</span>
                </div>
              ) : (
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span>GitHub</span>
                  <ArrowRightIcon />
                </a>
              )}

              {linkedinIsPlaceholder ? (
                <div className="contact-link-item contact-link-item--placeholder" aria-disabled="true">
                  <span>LinkedIn (Placeholder)</span>
                  <span className="badge badge--neutral">{t.contact.placeholderLinkTag}</span>
                </div>
              ) : (
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <span>LinkedIn</span>
                  <ArrowRightIcon />
                </a>
              )}

              <a href={siteConfig.links.scholar} className="contact-link-item">
                <span>Research Briefs (#research)</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
