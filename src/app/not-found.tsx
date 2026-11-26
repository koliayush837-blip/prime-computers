import Link from "next/link";
import { SearchX, ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <span className="large-icon">
          <SearchX size={29} />
        </span>
        <div className="micro-label">404 · PAGE NOT FOUND</div>
        <h1 className="not-found-title">This page isn’t in our catalogue.</h1>
        <p>
          The link may have changed. Explore our sample products or contact the
          store for help.
        </p>
        <div className="button-row">
          <Link className="btn btn-primary" href="/products">
            Explore Products
            <ArrowRight size={16} />
          </Link>
          <Link className="btn btn-white" href="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
