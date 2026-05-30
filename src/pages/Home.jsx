import { Link } from "react-router-dom";
import LeadForm from "../components/LeadForm";

const features = [
  {
    title: "AI Website Chatbot",
    text: "Answer customer questions 24/7 on your website with smart, branded conversations."
  },
  {
    title: "WhatsApp Automation",
    text: "Send follow-ups, qualify leads, and reply instantly using WhatsApp Business API."
  },
  {
    title: "Lead Management",
    text: "Capture every inquiry from chat and forms in one dashboard with status tracking."
  },
  {
    title: "Analytics & Insights",
    text: "Track conversations, response times, and conversion from first message to sale."
  }
];

const steps = [
  { step: "01", title: "Consultation", text: "We understand your business, customers, and automation goals." },
  { step: "02", title: "Setup", text: "We build your chatbot, connect WhatsApp, and configure workflows." },
  { step: "03", title: "Launch", text: "Go live on your website and WhatsApp with AI-powered replies." },
  { step: "04", title: "Optimize", text: "We monitor performance and improve responses over time." }
];

const plans = [
  {
    name: "Starter",
    price: "₹9,999",
    period: "/month",
    features: ["Website chatbot", "Basic FAQ automation", "Lead capture", "Email support"]
  },
  {
    name: "Growth",
    price: "₹19,999",
    period: "/month",
    featured: true,
    features: [
      "Everything in Starter",
      "WhatsApp Business API",
      "AI-powered replies",
      "Lead dashboard",
      "Priority support"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Multi-channel bots", "Custom integrations", "Dedicated manager", "SLA support"]
  }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">AI + WhatsApp for modern businesses</span>
          <h1>Turn conversations into customers with AI chat & WhatsApp automation</h1>
          <p>
            We build complete customer communication systems — smart website chatbots,
            WhatsApp Business API integration, and automated lead follow-ups that work
            while you sleep.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="primary-button">
              Book free consultation
            </Link>
            <Link to="/services" className="secondary-button">
              View services
            </Link>
          </div>
          <div className="hero-stats">
            <div><strong>500+</strong><span>Chats handled daily</span></div>
            <div><strong>98%</strong><span>Response rate</span></div>
            <div><strong>24/7</strong><span>Always available</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">Everything you need to automate customer chat</h2>
          <p className="section-subtitle">
            From first hello to WhatsApp follow-up — one platform for your entire customer journey.
          </p>
          <div className="feature-grid">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="section-inner">
          <h2 className="section-title">How it works</h2>
          <div className="steps-grid">
            {steps.map((item) => (
              <article key={item.step} className="step-card">
                <span className="step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">Simple, transparent pricing</h2>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`pricing-card ${plan.featured ? "featured" : ""}`}
              >
                {plan.featured ? <span className="plan-badge">Most popular</span> : null}
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  {plan.price}
                  <span>{plan.period}</span>
                </div>
                <ul>
                  {plan.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to="/contact" className={plan.featured ? "primary-button" : "secondary-button"}>
                  Get started
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cta">
        <div className="section-inner cta-split">
          <div>
            <h2>Ready to automate your customer conversations?</h2>
            <p>
              Fill out the form and our team will reach out on WhatsApp within 24 hours
              with a custom plan for your business.
            </p>
          </div>
          <div className="section-card">
            <LeadForm source="home" />
          </div>
        </div>
      </section>
    </>
  );
}
