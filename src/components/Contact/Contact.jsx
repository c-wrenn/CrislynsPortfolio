import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <p className="contact-label">LET'S CONNECT</p>

        <h2>
          Have a project or opportunity in mind?
          Let's talk.
        </h2>

        <p>
          I'm always interested in connecting with people,
          exploring new opportunities, and working on
          interesting projects. Feel free to reach out!
        </p>

        <div className="contact-links">

          <a href="mailto:wrencrislyn@gmail.com.com">
            Email Me ↗
          </a>

          <a
            href="https://github.com/c-wrenn"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;