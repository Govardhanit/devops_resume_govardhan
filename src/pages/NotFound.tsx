import { Link } from "react-router-dom";
import PortfolioLayout from "@/components/PortfolioLayout";
export default function NotFound() {
  return <PortfolioLayout><section className="page-intro"><p className="eyebrow">404</p><h1>Page not found<span className="accent">.</span></h1><p className="lead">This page has moved or doesn't exist.</p><Link className="primary-button" to="/">Return home</Link></section></PortfolioLayout>;
}
