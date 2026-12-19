import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap block-space">
      <div className="eyebrow">404 · cliprovo</div>
      <h1>Page not found</h1>
      <div className="actions">
        <Link className="btn" href="/">
          Back to Home
        </Link>
        <Link className="btn outline-btn" href="/contact/">
          Discuss Your Project
        </Link>
      </div>
    </div>
  );
}
