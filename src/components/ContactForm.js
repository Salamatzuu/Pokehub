import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import emailjs from '@emailjs/browser'; 

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSent(false);

    try {
      await emailjs.send(
        'service_vdhydcw',      
        'template_a4uiozp',     
        {
          name: form.name,
          email: form.email,
          title: form.message,
        },
        '5n2vufOkPKnU4x7Zh'       
      );

      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Failed to send message. Please try again later.');
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatedSection
      id="contact"
      className="max-w-4xl mx-auto mt-8 bg-crimson bg-opacity-10 border-2 border-crimson shadow-lg rounded-2xl p-8 font-poppins flex flex-col md:flex-row gap-12 items-stretch"
    >
      {/* Left Column: Details */}
      <div className="flex-1 bg-bg bg-opacity-30 rounded-2xl p-7 shadow-md border border-crimson flex flex-col justify-center mb-8 md:mb-0">
        <h2 className="text-2xl font-bold text-crimson mb-4 font-poppins">How to Fill Out the Form</h2>
        <ul className="space-y-4 text-headline font-poppins">
          <li>
            <span className="font-bold text-crimson">Name:</span> 
            <span className="ml-2">Enter your trainer name, nickname, or real name. This helps us personalize our response!</span>
          </li>
          <li>
            <span className="font-bold text-crimson">Email:</span>
            <span className="ml-2">Please provide a valid email so we can reply to your inquiry or send you updates.</span>
          </li>
          <li>
            <span className="font-bold text-crimson">Message:</span>
            <span className="ml-2">
              Share your question, feedback, or Pokémon story. 
              <br />
              <span className="font-semibold text-cobalt">
                If you have extra details to ask or want to provide more context (like which cards, packs, or events you’re interested in), please include them here!
              </span>
            </span>
          </li>
        </ul>
        <div className="mt-6 text-cobalt font-semibold text-base">
          <span>Example:</span>
          <div className="mt-2 p-3 bg-cobalt bg-opacity-10 rounded-lg text-headline">
            "Hi Dan's Pokehub! My name is Misty, and I'd like to know how to get rare Pokémon cards. My email is misty@cerulean.com. I’m especially interested in Charizard cards and upcoming tournaments. Thanks!"
          </div>
          <div className="mt-2 p-3 bg-crimson bg-opacity-5 rounded-lg text-headline">
            <span className="font-bold text-crimson">Tip:</span> The more details you provide, the better we can help!
          </div>
        </div>
      </div>

      {/* Right Column: Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="flex-1 flex flex-col justify-center bg-crimson bg-opacity-10 rounded-2xl p-8 shadow-md border-2 border-crimson"
      >
        <h2 className="text-center font-bold text-crimson mb-6 text-2xl font-poppins">
          Contact Us
        </h2>
        <div>
          <label htmlFor="name" className="text-crimson font-bold mb-1 block">Name</label>
          <input
            name="name"
            id="name"
            type="text"
            className="w-full mb-4 p-2 rounded bg-bg border-2 border-crimson font-poppins focus:outline-none focus:border-cobalt"
            value={form.name}
            onChange={handleChange}
            required
            disabled={sending}
          />
        </div>
        <div>
          <label htmlFor="email" className="text-crimson font-bold mb-1 block">Email</label>
          <input
            name="email"
            id="email"
            type="email"
            className="w-full mb-4 p-2 rounded bg-bg border-2 border-crimson font-poppins focus:outline-none focus:border-cobalt"
            value={form.email}
            onChange={handleChange}
            required
            disabled={sending}
          />
        </div>
        <div>
          <label htmlFor="message" className="text-crimson font-bold mb-1 block">Message</label>
          <textarea
            name="message"
            id="message"
            className="w-full mb-4 p-2 rounded min-h-[80px] bg-bg border-2 border-crimson font-poppins focus:outline-none focus:border-cobalt"
            value={form.message}
            onChange={handleChange}
            required
            disabled={sending}
          />
        </div>
        <button
          type="submit"
          className="w-full font-bold py-3 rounded bg-crimson text-bg font-poppins transition hover:bg-cobalt"
          disabled={sending}
        >
          {sending ? 'Sending...' : 'Send Message'}
        </button>
        {sent && (
          <div className="text-green-600 text-center font-bold mt-4">
            Message sent successfully!
          </div>
        )}
        {error && <div className="text-red-600 text-center font-bold mt-4">{error}</div>}
      </form>
    </AnimatedSection>
  );
};

export default ContactForm;
