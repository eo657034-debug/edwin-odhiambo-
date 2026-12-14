"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/portfolio";

const defaultMessage = "Hi Edwin, I’d like to discuss a project.";

export default function WhatsAppContact() {
  const [message, setMessage] = useState("");
  const text = message.trim() || defaultMessage;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <div className="whatsapp-contact">
      <p className="whatsapp-contact-intro">
        Write a message here and continue the conversation directly with Edwin on WhatsApp.
      </p>
      <label htmlFor="whatsapp-message">Your message</label>
      <textarea
        id="whatsapp-message"
        name="whatsapp-message"
        rows={6}
        maxLength={2000}
        placeholder="Hi Edwin, I’m interested in discussing a project..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <a
        className="btn btn--ember whatsapp-contact-button"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={15} aria-hidden="true" />
        Send on WhatsApp
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <p className="whatsapp-contact-note">
        Opens a WhatsApp chat with {siteConfig.whatsappDisplay}. Review and send
        your message in WhatsApp.
      </p>
    </div>
  );
}
