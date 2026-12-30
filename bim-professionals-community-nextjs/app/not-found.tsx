

/* Shown for any address that does not exist. */
export default function NotFound() {
  return (
    <>
      <section className="container page-end stack-lg" style={{ paddingTop: "var(--space-3xl)" }}>
        <h1>Page not found</h1>
        <p className="lead">The address may have a typo, or the page has moved.</p>
        <div className="row"><a className="btn" href="/">Go to the home page</a><a className="btn btn--quiet" href="/site-map">See every page</a></div>
      </section>
      
    </>
  );
}
