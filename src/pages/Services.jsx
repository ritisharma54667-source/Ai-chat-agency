import { Link } from "react-router-dom";

const services = [
  {
    title: "Website AI Chatbot",
    description:
      "Embed a smart chat widget on your website that answers FAQs, captures leads, and hands off to your team when needed.",
    points: ["Custom branding", "FAQ training", "Lead capture forms", "24/7 availability"]
  },
  {
    title: "WhatsApp Business API",
    description:
      "Connect Meta WhatsApp Cloud API to send automated replies, order updates, and marketing messages to opted-in customers.",
    points: ["Template messages", "Two-way chat", "Broadcast campaigns", "Webhook integration"]
  },
  {
    title: "Lead Qualification Automation",
    description:
      "Automatically score and route leads based on their answers — hot leads go to sales, others get nurture sequences.",
    points: ["Smart routing", "Auto follow-ups", "CRM sync ready", "Status tracking"]
  },
  {
    title: "Conversation Analytics",
    description:
      "Track every chat from first message to conversion. See response times, popular questions, and drop-off points.",
    points: ["Live dashboard", "Chat history", "Performance metrics", "Export reports"]
  },
  {
    title: "Multi-channel Inbox",
    description:
      "Manage website chat and WhatsApp messages from one unified inbox so your team never misses a customer.",
    points: ["Unified inbox", "Team assignments", "Quick replies", "Notes & tags"]
  },
  {
    title: "Custom Integrations",
    description:
      "Connect your chatbot to CRM, payment gateways, booking systems, and internal tools your business already uses.",
    points: ["API connections", "Webhooks", "Zapier / n8n", "Custom workflows"]
  }
];

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="section-inner">
          <h1>Our Services</h1>
          <p>
            End-to-end AI chat and WhatsApp automation solutions for businesses that want
            to grow without hiring more support staff.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="services-cta">
            <h2>Not sure which service you need?</h2>
            <p>Book a free 15-minute consultation and we will recommend the right plan.</p>
            <Link to="/contact" className="primary-button">
              Talk to our team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
