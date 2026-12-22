import PortfolioLayout from "@/components/PortfolioLayout";

export default function Contact() {
  return <PortfolioLayout>
    <section className="page-intro"><p className="eyebrow">Contact</p><h1>Let's connect<span className="accent">.</span></h1><p className="lead">Interested in cloud engineering, reliability, or collaborating on a project? Reach out.</p></section>
    <section className="contact-grid">
      <article className="panel"><h2>Get in touch</h2><div className="contact-details"><div><p className="eyebrow">Email</p><a href="mailto:govardhan.p.work@gmail.com">govardhan.p.work@gmail.com</a></div><div><p className="eyebrow">Phone</p><a href="tel:+918925092002">+91 8925092002</a></div><div><p className="eyebrow">Location</p><p>Chennai, India</p></div><div><p className="eyebrow">Profiles</p><div className="inline-links"><a href="https://www.linkedin.com/in/govardhan-p/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/Govardhanit" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></div></article>
      <article className="panel"><h2>Send a message</h2><form className="contact-form" action="https://formsubmit.co/govardhan.p.work@gmail.com" method="POST">
        <label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name" />
        <label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" />
        <label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} required />
        <button className="primary-button" type="submit">Send message</button>
      </form></article>
    </section>
  </PortfolioLayout>;
}
