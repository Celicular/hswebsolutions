'use client';

import React from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram
} from 'react-icons/fa';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: <FaMapMarkerAlt />,
      label: 'Address',
      value: 'Adityapur, Jamshedpur, Jharkhand, India',
      link: null
    },
    {
      icon: <FaPhoneAlt />,
      label: 'Phone',
      value: '+91 9942868093',
      link: 'tel:+919942868093'
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'hsg090907.jsr@gmail.com',
      link: 'mailto:hsg090907.jsr@gmail.com'
    },
    {
      icon: <FaClock />,
      label: 'Business Hours',
      value: 'Mon - Fri: 9:00 AM - 6:00 PM',
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      url: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: <FaLinkedinIn />,
      url: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    {
      icon: <FaTwitter />,
      url: 'https://twitter.com',
      label: 'Twitter'
    },
    {
      icon: <FaInstagram />,
      url: 'https://instagram.com',
      label: 'Instagram'
    }
  ];

  return (
    <div className="rounded-2xl bg-accent border border-line p-6 sm:p-8 shadow-soft">
      <h2 className="font-display text-2xl font-bold text-ink-main mb-6">Contact Info</h2>

      <div className="space-y-5">
        {contactDetails.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-loud-soft border border-loud-border text-loud">
              {item.icon}
            </div>
            <div className="min-w-0">
              <div className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted mb-0.5">
                {item.label}
              </div>
              {item.link ? (
                <a href={item.link} className="text-sm font-medium text-ink-main hover:text-loud transition-colors break-all">
                  <div>{item.value}</div>
                </a>
              ) : (
                <div className="text-sm font-medium text-ink-main">{item.value}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
