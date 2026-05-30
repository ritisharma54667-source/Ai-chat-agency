import LeadForm from "../components/LeadForm";

const contactItems = [
  {
    label: "Email",
    value: "ritisharma54667@gmail.com",
    href: "mailto:ritisharma54667@gmail.com"
  },
  {
    label: "Phone",
    value: "+91 7838169841",
    href: "tel:+917838169841"
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/917838169841?text=Hi%2C%20I%20want%20to%20know%20about%20AI%20chat%20and%20WhatsApp%20automation."
  },
  {
    label: "Hours",
    value: "Mon – Sat, 9 AM – 7 PM IST",
    href: null
  }
];

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="section-inner">
          <h1>Contact Us</h1>
          <p>
            Have a question or ready to get started? Reach out and we will respond within
            24 hours on WhatsApp or email.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner contact-split">
          <div className="contact-info">
            <h2>Get in touch</h2>
            <p className="muted">
              Share your business details and we will map a simple automation plan tailored
              to your goals.
            </p>

            <div className="contact-cards">
              {contactItems.map((item) => (
                <div key={item.label} className="contact-card">
                  <span className="contact-label">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="section-card">
            <h2>Request a callback</h2>
            <LeadForm source="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
