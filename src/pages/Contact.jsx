// FILE: src/pages/Contact.jsx
import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold text-text-base mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-text-muted">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-base">
            <h2 className="text-2xl font-semibold text-text-base mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-base mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-base mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-base mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-base mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="input-base resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center"
              >
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <FiSend className="ml-2" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div className="card-base mb-6">
              <h2 className="text-2xl font-semibold text-text-base mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <FiMail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-base mb-1">Email</h3>
                    <p className="text-text-muted">support@archconnect.com</p>
                    <p className="text-text-muted">hello@archconnect.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <FiPhone size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-base mb-1">Phone</h3>
                    <p className="text-text-muted">+91 98765 43210</p>
                    <p className="text-text-muted">Mon-Fri, 9AM-6PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-base mb-1">Office</h3>
                    <p className="text-text-muted">
                      123, Innovation Hub<br />
                      Whitefield, Bangalore<br />
                      Karnataka 560066, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card-base h-64 flex items-center justify-center bg-surface">
              <p className="text-text-muted">Map Placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
