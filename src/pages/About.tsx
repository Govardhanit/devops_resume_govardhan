import PortfolioLayout, { Tags, WorkAreas } from "@/components/PortfolioLayout";

const skillGroups = [
  ["Cloud infrastructure", ["AWS", "Azure", "GCP", "EC2", "VPC", "Storage sizing"]],
  ["Observability & reliability", ["Datadog", "Nagios", "Grafana", "Synthetic checks", "Agent onboarding", "Log analysis", "Incident response"]],
  ["Systems & troubleshooting", ["Windows Server", "Linux", "SSH/RDP", "Rancher", "WildFly", "Heap/thread dump collection"]],
  ["Development & DevOps", ["Software development", "CI/CD", "Azure DevOps", "Git", "Ansible", "Docker", "Terraform (lab/learning)"]],
];

export default function About() {
  return <PortfolioLayout>
    <section className="page-intro"><p className="eyebrow">About me</p><h1>From software engineering to cloud reliability<span className="accent">.</span></h1><p className="lead">I'm a Cloud Engineer at Kripya Solutions in Chennai. My earlier experience in software development and DevOps gives me a practical understanding of the applications and cloud infrastructure I work with today.</p></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">Production responsibilities</p><h2>How I work</h2></div></div><WorkAreas/></section>
    <section className="section"><p className="eyebrow">Toolbox</p><h2>Skills & technologies</h2><div className="card-grid skill-grid">{skillGroups.map(([title, items]) => <article className="panel" key={title as string}><h3>{title}</h3><Tags items={items as string[]}/></article>)}</div></section>
    <section className="panel education"><p className="eyebrow">Education & growth</p><h2>B.Tech in Information Technology</h2><p>Chennai Institute of Technology · 2019–2023 · GPA 8.1/10</p><p>Continuing to study AWS Solutions Architect Associate concepts and site reliability practices.</p></section>
  </PortfolioLayout>;
}
