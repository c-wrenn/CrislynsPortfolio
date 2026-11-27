import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <p className="contact-label">LET'S CONNECT</p>

        <h2>
          Have a Project or Opportunity in Mind?
          Let's talk.
        </h2>

        <p className="closing">
          I'm always looking to expand my network,
          take on new challenges, and contribute
          to meaningful projects. Let's connect and
          see what we can create together.
        </p>




        <div className="email-link">
            <a href="mailto:wrencrislyn@gmail.com">
            wrencrislyn@gmail.com ↗
            </a>
        </div>



        <div className="contact-links">

          <a
            href="https://github.com/c-wrenn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="https://skillicons.dev/icons?i=github" alt="Github" />
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="https://skillicons.dev/icons?i=linkedin" alt="LinkedIn" />
            LinkedIn ↗
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;