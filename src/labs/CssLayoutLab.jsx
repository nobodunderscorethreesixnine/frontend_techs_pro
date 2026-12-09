import './CssLayoutLab.css';

const CARDS = [
  { id: 1, label: 'Sprint Progress', value: 'Sprint 2 / 6' },
  { id: 2, label: 'Open Tickets', value: 'PRO-201' },
  { id: 3, label: 'Build Status', value: 'Passing' },
  {
    id: 4,
    label: 'Long API Endpoint (Overflow Test)',
    value:
      'https://api.frontendtechspro.dev/v1/workspaces/nepal-kathmandu/deployments/production-status-check',
    truncate: true,
  },
];

export default function CssLayoutLab() {
  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <strong>PRO-201: CSS Layout Lab</strong>
        <span>Grid + Flexbox</span>
      </header>

      <aside className="dashboard-sidebar">
        <p>Sidebar (240px fixed on desktop)</p>
      </aside>

      <main className="dashboard-main">
        <h2>Responsive Flex Card Cluster</h2>
        <div className="card-cluster">
          {CARDS.map((card) => (
            <article key={card.id} className="metric-card">
              <h3>{card.label}</h3>
              <p className={card.truncate ? 'truncate-url' : ''}>
                {card.value}
              </p>
            </article>
          ))}
        </div>
      </main>

      <footer className="dashboard-footer">
        Holy Grail Grid Footer (grid-column: 1 / -1)
      </footer>
    </div>
  );
}
