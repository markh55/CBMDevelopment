import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-page" aria-labelledby="contact-heading">
        <div className="contact-content" id="contact">
          <aside className="contact-details">
            <h1 id="contact-heading">Contact Us</h1>

            <div className="detail-group">
              <p className="detail-label">Email:</p>
              <p className="detail-value"></p>
            </div>

            <div className="detail-group">
              <p className="detail-label">WhatsApp:</p>
              <p className="detail-value"></p>
            </div>
          </aside>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Name" aria-label="Name" />
            <input type="text" placeholder="Company" aria-label="Company" />
            <input type="text" placeholder="Location" aria-label="Location" />
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              aria-label="Phone Number"
            />
            <input
              type="url"
              placeholder="Existing website"
              aria-label="Existing website"
            />
            <textarea placeholder="Message" aria-label="Message" rows={5} />
            <button
              type="submit"
              className="glow-btn"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--x",
                  `${e.clientX - r.left}px`,
                );
                e.currentTarget.style.setProperty(
                  "--y",
                  `${e.clientY - r.top}px`,
                );
              }}
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      <style>{`
        .contact-page {
          width: 100%;
          background: #f3f1f1;
          min-height: 100vh;
        }

        .contact-content {
          max-width: 1120px;
          margin: 0 auto;
          padding: clamp(40px, 5vw, 78px) 22px 78px;
          display: grid;
          grid-template-columns: minmax(260px, 1fr) minmax(320px, 1.4fr);
          gap: clamp(26px, 4vw, 66px);
          align-items: start;
        }

        .contact-details h1 {
          color: #0a2740;
          font-size: clamp(2.2rem, 4.1vw, 3.5rem);
          line-height: 1;
          margin-bottom: 30px;
          letter-spacing: -0.05em;
        }

        .detail-group {
          margin-bottom: 28px;
        }

        .detail-label {
          color: #6a727f;
          font-size: 1.02rem;
          margin-bottom: 5px;
          line-height: 1.25;
        }

        .detail-value {
          color: #0a2740;
          font-size: 1.08rem;
          font-weight: 600;
          line-height: 1.35;
          max-width: 32ch;
        }

        .contact-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          border: 1px solid #e3e5e9;
          background: #edf0f3;
          color: #11243d;
          padding: 14px 14px;
          border-radius: 4px;
          outline: none;
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #7f8791;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #0a2740;
          box-shadow: 0 0 0 2px rgba(10, 39, 64, 0.12);
        }

        .contact-form textarea {
          grid-column: 1 / -1;
          resize: vertical;
          min-height: 112px;
        }

        .glow-btn {
          justify-self: start;
          position: relative;
          isolation: isolate;
          padding: 18px 38px;
          font: inherit;
          font-size: 1.125rem;
          font-weight: 500;
          color: #0a2740;
          background: rgba(10, 39, 64, 0.04);
          border: 0;
          border-radius: 12px;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
            box-shadow 0.25s;
        }

        .glow-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          padding: 1px;
          border-radius: inherit;
          background: radial-gradient(
            140px circle at var(--x, 50%) var(--y, 0%),
            #0a2740,
            rgba(10, 39, 64, 0.3) 70%
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .glow-btn:hover {
          box-shadow: 0 0 28px -8px rgba(10, 39, 64, 0.6);
        }

        .glow-btn:active {
          transform: scale(0.97);
        }

        @media (max-width: 900px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: 34px;
            padding-bottom: 60px;
          }

          .contact-form {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

export default Contact;
