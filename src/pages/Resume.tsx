import PortfolioLayout, { Tags } from "@/components/PortfolioLayout";

const current = [
  "Monitor production infrastructure and customer-facing services across AWS, Azure and GCP using Datadog and Nagios, including infrastructure monitors, dashboards and synthetic load-balancer checks.",
  "Created API-driven synthetic load-balancer checks in Datadog for AWS and Azure using JSON-based configurations and retrieved metrics to monitor endpoint health.",
  "Automate installation and configuration of Datadog agent packages across servers using Ansible, reducing repetitive installation steps and improving consistency.",
  "Investigate CPU, memory, disk utilization, application health and connectivity issues; collect logs, heap/thread dumps when appropriate, and other diagnostic evidence.",
  "Coordinate customer onboarding and operational readiness; handle high-priority cloud environments within a platform serving 2,000+ customers and coordinate escalations with engineering teams.",
  "Recommend storage capacity based on observed utilization, perform cloud resizing activities, and validate recovery where applicable.",
  "Document incident actions, findings and resolutions in Cloud Jira; communicate with stakeholders throughout the incident lifecycle.",
];

export default function Resume() {
  return <PortfolioLayout>
    <section className="page-intro"><p className="eyebrow">Professional experience</p><h1>Experience & education<span className="accent">.</span></h1><p className="lead">Cloud Engineer with a background in software development and DevOps, focused on observability, incident response and customer-facing cloud operations.</p><div className="hero-actions"><button className="primary-button" onClick={() => window.print()}>Print current experience</button><a className="secondary-button" href="/resume.pdf" download>Download previous résumé (PDF)</a></div><p className="small">The web experience below contains the latest role; the existing PDF predates that update.</p></section>
    <section className="timeline">
      <article className="panel role-card"><div className="role-heading"><div><p className="eyebrow"><span className="status-dot"/> Current</p><h2>Cloud Engineer</h2><p>Kripya Solutions · Chennai</p></div><span className="date-label">Dec 2025 – Present</span></div><ul className="detail-list">{current.map(item => <li key={item}>{item}</li>)}</ul><Tags items={["Datadog","Ansible","Nagios","AWS","Azure","GCP","Cloud Jira","Rancher"]}/></article>
      <article className="panel role-card"><div className="role-heading"><div><h2>Software Engineer</h2><p>NJS Infotech · Chennai</p></div><span className="date-label">Jun 2023 – Sep 2025</span></div>
        <ul className="detail-list"><li>Developed and maintained software applications and automated workflows.</li><li>Worked on DevOps operations, CI/CD pipelines, automated test integration and application deployments.</li><li>Contributed to release workflows, deployment validation and troubleshooting.</li></ul><Tags items={["Software development","DevOps","CI/CD","Azure DevOps","Git"]}/>
      </article>
      <article className="panel role-card"><div className="role-heading"><div><h2>Design Lead</h2><p>AIROSSPACE R&amp;D · Chennai</p></div><span className="date-label">Nov 2023 – Jan 2024</span></div><p>Contributed to social media strategy, content creation and client-facing demonstrations.</p></article>
      <article className="panel role-card"><p className="eyebrow">Education</p><h2>B.Tech in Information Technology</h2><p>Chennai Institute of Technology · 2019–2023 · GPA 8.1/10</p></article>
    </section>
  </PortfolioLayout>;
}
