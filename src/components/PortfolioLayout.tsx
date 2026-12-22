import type { ReactNode } from "react";
import Navigation from "./Navigation";

export const workAreas = [
  { title: "Monitoring & observability", detail: "Monitor cloud infrastructure and applications with Datadog and Nagios. Use dashboards, CPU/memory/disk alerts, API-driven AWS/Azure synthetic load-balancer checks and retrieved metrics to identify availability and performance issues.", tags: ["Datadog", "Nagios", "Grafana"] },
  { title: "Incident troubleshooting", detail: "Triage CPU, memory, disk, application and connectivity alerts. Collect diagnostic evidence, collaborate with engineering teams, coordinate service restoration and capture findings in Cloud Jira.", tags: ["Incident response", "Jira", "Windows & Linux"] },
  { title: "Customer onboarding & critical accounts", detail: "Coordinate onboarding and cloud operations for high-priority customer environments within a platform serving 2,000+ customers. Coordinate escalations and investigate service-impacting issues with customer-facing and L3 teams.", tags: ["Customer onboarding", "Escalations", "Stakeholder coordination"] },
  { title: "Datadog deployment automation", detail: "Use Ansible to automate installation and configuration of Datadog agent packages across servers, standardizing monitoring onboarding and reducing repetitive manual steps.", tags: ["Ansible", "Datadog Agent", "Automation"] },
  { title: "Multi-cloud infrastructure", detail: "Assess storage utilization across AWS, Azure and GCP, recommend capacity changes to customers, and carry out infrastructure remediation and validation.", tags: ["AWS", "Azure", "GCP"] },
];

export function Tags({ items }: { items: string[] }) {
  return <ul className="tag-list" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function WorkAreas() {
  return <div className="card-grid">{workAreas.map((area, idx) => <article key={area.title} className="panel work-card">
    <span className="section-number">0{idx + 1}</span>
    <h3>{area.title}</h3><p>{area.detail}</p><Tags items={area.tags}/>
  </article>)}</div>;
}

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return <div className="portfolio">
    <Navigation />
    <main id="content" className="page-container">{children}</main>
    <footer className="site-footer"><div><span>Govardhan P · Cloud Engineer</span><span>Chennai, India</span></div>
      <div><a href="https://github.com/Govardhanit" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/govardhan-p/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>
    </footer>
  </div>;
}
