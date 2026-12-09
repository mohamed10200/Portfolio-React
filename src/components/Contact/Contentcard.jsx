import React, { useState } from 'react';
import styled from 'styled-components';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    comment: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', comment: '' });
  };

  return (
    <section
      id="contact"
      className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 py-20 sm:px-6"
    >
      <div className="mb-10 text-center">
        <span className="text-xs font-bold tracking-[0.18em] text-purple-400 uppercase">
          GET IN TOUCH
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Contact & Feedback
        </h2>
        <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-500" />
      </div>

      <StyledWrapper>
        <div className="card">
          <span className="title">Leave a Comment</span>
          <form className="form" action="https://formspree.io/f/mljngneq" method="POST">
            <div className="group">
              <input
                placeholder=" "
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label htmlFor="name">Name</label>
            </div>

            <div className="group">
              <input
                placeholder=" "
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label htmlFor="email">Email</label>
            </div>

            <div className="group">
              <textarea
                placeholder=" "
                id="comment"
                name="comment"
                rows={5}
                value={formData.comment}
                onChange={handleChange}
                required
              />
              <label htmlFor="comment">Comment</label>
            </div>

            <button type="submit">
              {submitted ? 'Sent Successfully ✓' : 'Submit'}
            </button>
          </form>
        </div>
      </StyledWrapper>
    </section>
  );
};

const StyledWrapper = styled.div`
  width: 100%;
  max-width: 440px;

  .card {
    background: linear-gradient(
      160deg,
      rgba(22, 13, 40, 0.92),
      rgba(12, 8, 22, 0.95)
    );
    border: 1px solid rgba(168, 85, 247, 0.3);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65),
      0 0 28px rgba(168, 85, 247, 0.14);
    backdrop-filter: blur(12px);
    border-radius: 18px;
    padding: 26px 22px;
    width: 100%;
    display: flex;
    flex-direction: column;
    color: #f5efff;
  }

  .title {
    font-size: 22px;
    font-weight: 700;
    text-align: center;
    color: #ffffff;
    letter-spacing: 0.01em;
  }

  .form {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .group {
    position: relative;
    width: 100%;
  }

  .form .group input,
  .form .group textarea {
    padding: 12px 14px;
    border-radius: 10px;
    border: 1px solid rgba(192, 132, 252, 0.25);
    outline: none;
    width: 100%;
    background-color: rgba(16, 10, 29, 0.75);
    color: #ffffff;
    font-size: 14px;
    transition: border-color 0.25s ease, box-shadow 0.25s ease,
      background-color 0.25s ease;
    box-sizing: border-box;
  }

  .form .group textarea {
    resize: none;
    height: 110px;
  }

  .form .group label {
    font-size: 13px;
    color: rgba(216, 180, 254, 0.68);
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 0 6px;
    border-radius: 6px;
    background-color: #130b24;
    pointer-events: none;
    transition: all 0.25s ease;
  }

  .form .group input:focus,
  .form .group textarea:focus {
    border-color: #a855f7;
    box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.18);
    background-color: rgba(20, 12, 36, 0.9);
  }

  .form .group input:focus + label,
  .form .group textarea:focus + label,
  .form .group input:not(:placeholder-shown) + label,
  .form .group textarea:not(:placeholder-shown) + label {
    top: -10px;
    left: 10px;
    font-size: 11.5px;
    font-weight: 600;
    color: #d8b4fe;
    background-color: #140c24;
  }

  .form button {
    margin-top: 4px;
    background: linear-gradient(135deg, #9333ea, #a855f7);
    color: #fff;
    border: 1px solid rgba(216, 180, 254, 0.3);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(147, 51, 234, 0.35);
    transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
  }

  .form button:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
    box-shadow: 0 10px 28px rgba(168, 85, 247, 0.45);
  }

  .form button:active {
    transform: translateY(0);
  }
`;

export default ContactForm;