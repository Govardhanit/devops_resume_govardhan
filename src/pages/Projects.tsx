import PortfolioLayout, { Tags } from "@/components/PortfolioLayout";

const projects = [
  { type: "Production experience", title: "API-driven synthetic load balancer monitoring", detail: "Created Datadog synthetic checks for AWS and Azure load balancers using API integrations and JSON-based configurations. Retrieved monitoring metrics to help validate endpoint health and investigate service-impacting alerts.", tags: ["Datadog Synthetics", "AWS", "Azure", "REST API", "JSON", "Load balancers"] },
  { type: "Production experience", title: "Datadog monitoring onboarding with Ansible", detail: "Automated Datadog agent package installation across servers with Ansible to speed up onboarding and standardize monitoring configuration. Triaged agent connectivity issues when expected data did not appear in Datadog.", tags: ["Datadog Agent", "Ansible", "Monitoring", "Troubleshooting"] },
  { type: "Production experience", title: "Observability & production incident response", detail: "Used Datadog infrastructure monitors, dashboards and synthetic load-balancer checks, plus Nagios and Grafana, to investigate alerts and coordinate remediation for customer-facing services. Documented findings and actions in Cloud Jira.", tags: ["Datadog", "Nagios", "Grafana", "Cloud Jira", "Incident response"] },
  { type: "Personal AWS lab", title: "Scalable web application on AWS", detail: "Built a two-AZ VPC with private EC2 instances, an Application Load Balancer and Auto Scaling. Investigated a 502 response and a separate target health-check issue.", tags: ["VPC", "EC2", "ALB", "Auto Scaling"], url: "https://github.com/Govardhanit/aws-scalable-webapp-architecture" },
  { type: "Personal AWS lab", title: "Jenkins on Amazon EC2", detail: "Set up an Ubuntu EC2 instance for Jenkins with network access controls, and validated access to the service.", tags: ["EC2", "Ubuntu", "Jenkins", "Security groups"] },
  { type: "Personal AWS lab", title: "Secure VPC with EC2 instances", detail: "Designed public and private subnets, route tables, and access controls to practice secure cloud networking.", tags: ["VPC", "EC2", "IAM", "NAT Gateway"] },
  { type: "Previous work", title: "Azure CI/CD for application deployment", detail: "Worked with Azure DevOps pipelines for automated builds, testing and application deployment.", tags: ["Azure DevOps", "CI/CD", "Automated testing", "Deployment"] },
  { type: "Previous work", title: "MOMKit reporting tool", detail: "Developed manufacturing reports and application dashboards to streamline reporting workflows.", tags: ["Software development", "Application dashboards", "Reporting"] },
];

export default function Projects() {
  return <PortfolioLayout>
    <section className="page-intro"><p className="eyebrow">Selected work</p><h1>Projects that build practical skills<span className="accent">.</span></h1><p className="lead">Cloud architecture labs and previous software engineering projects. Production customer work is described without exposing customer names or internal systems.</p></section>
    <section className="card-grid project-grid">{projects.map(project => <article key={project.title} className="panel project-card"><p className="eyebrow">{project.type}</p><h2>{project.title}</h2><p>{project.detail}</p><Tags items={project.tags}/>{project.url && <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>}</article>)}</section>
  </PortfolioLayout>;
}
