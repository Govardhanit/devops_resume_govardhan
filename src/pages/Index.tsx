import { Link } from "react-router-dom";
import PortfolioLayout, { Tags, WorkAreas } from "@/components/PortfolioLayout";

export default function Index() {
  return <PortfolioLayout>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"/> Cloud Engineer · Chennai, India</p>
        <h1>Hi, I'm<br/>Govardhan P<span className="accent">.</span></h1>
        <p className="hero-subtitle">Building reliable cloud operations.</p>
        <p className="lead">I work across AWS, Azure and GCP production environments, automating observability, troubleshooting infrastructure and applications, and coordinating customer onboarding. My software engineering background connects application development with cloud operations.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/cv">View experience <span aria-hidden="true">↗</span></Link>
          <Link className="secondary-button" to="/projects">Explore projects</Link>
        </div>
        <Tags items={["Datadog", "Ansible", "Nagios", "AWS", "Azure", "GCP"]}/>
      </div>
      <aside className="profile-panel panel">
        <img className="profile-image" src="/uploads/profile.jpg" alt="Govardhan P" width="240" height="240"/>
        <div><p className="eyebrow">Current role</p><h2>Cloud Engineer</h2><p>Kripya Solutions · Dec 2025 – Present</p></div>
        <div className="profile-divider"/>
        <p className="small">Previous experience: Software Engineer · Development & DevOps · NJS Infotech</p>
        <div className="inline-links"><a target="_blank" rel="noopener noreferrer" href="https://github.com/Govardhanit">GitHub ↗</a><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/govardhan-p/">LinkedIn ↗</a></div>
      </aside>
    </section>
    <section className="section">
      <div className="section-heading"><div><p className="eyebrow">01 / What I do</p><h2>Cloud operations, end to end</h2></div><p>From the first alert to troubleshooting, coordination and follow-through.</p></div>
      <div className="impact-strip">
        <div><strong>2,000+</strong><span>Customers served by the platform</span></div>
        <div><strong>3 clouds</strong><span>AWS, Azure &amp; GCP operations</span></div>
        <div><strong>Datadog + Ansible</strong><span>Automated Datadog Agent installation across servers</span></div>
      </div><WorkAreas/>
    </section>
    <section className="section compact-section"><p className="eyebrow">02 / Projects & growth</p><h2>Learning by building.</h2><p className="lead">Hands-on AWS architecture labs and CI/CD projects complement my day-to-day production operations. I'm building toward site reliability engineering.</p><Link className="text-link" to="/projects">View selected projects →</Link></section>
  </PortfolioLayout>;
}
