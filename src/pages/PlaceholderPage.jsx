function PlaceholderPage({ title }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-icon">🚧</div>
      <h2>{title}</h2>
      <p>This page will be connected when the responsible team member finishes their part.</p>
    </section>
  );
}

export default PlaceholderPage;
