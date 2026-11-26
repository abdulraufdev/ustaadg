export default function Loading() {
  return <main className="page-shell"><div className="container" aria-label="Loading"><div className="page-heading"><span className="eyebrow">Please wait</span><h1>Loading Tutorly…</h1></div><div className="steps-grid">{[1, 2, 3].map((item) => <div className="loading-skeleton" key={item} />)}</div></div></main>
}
