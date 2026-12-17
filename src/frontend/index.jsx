// WHY (16 Dec 2026, Open Mother, UI wiring fix): the old import pulled ../resolver/retire straight into the frontend, which Forge's custom UI sandbox cannot do, and nothing mounted the React app - the page served was the static placeholder index.html. Now: @forge/bridge invoke() calls the gravekeeper-resolver-fn function module (handler resolver/retire.retireHandler), React mounts into #root, and the headline reports the scanned count instead of a fabricated total.
import React, { useState, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { invoke, view } from '@forge/bridge';
import './styles.css';

const RESOLVER_KEY = 'gravekeeper-resolver-fn';

const LAST_RECEIPT_KEY = 'graveyard:last-receipt';
const KEPT_KEY = 'graveyard:kept-pages';

export default function App() {
  const [stale, setStale] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [phase, setPhase] = useState('reading-pulse'); // loading | error | success
  const [kept, setKept] = useState([]);
  const [spaceKey, setSpaceKey] = useState('');
  const [scanned, setScanned] = useState(0);

  useEffect(() => {
    view.getContext().then(({ space }) => setSpaceKey(space.key));
    const last = localStorage.getItem(LAST_RECEIPT_KEY);
    if (last) setReceipt(JSON.parse(last));
    const keptPages = localStorage.getItem(KEPT_KEY);
    if (keptPages) setKept(JSON.parse(keptPages));
  }, []);

  const loadPulse = useCallback(async () => {
    setPhase('reading-pulse');
    try {
      const response = await invoke(RESOLVER_KEY, { action: 'findStalePages', spaceKey });
      setScanned(response.scanned || 0);
      setStale((response.stale || []).filter((p) => !kept.includes(p.pageId)));
      setPhase('success');
    } catch (err) {
      setPhase('error');
    }
  }, [spaceKey, kept]);

  useEffect(() => {
    if (spaceKey) loadPulse();
  }, [spaceKey, loadPulse]);

  const retire = async (page) => {
    try {
      const r = await invoke(RESOLVER_KEY, {
        action: 'retirePage',
        pageId: page.pageId,
        spaceKey,
        carriedToTitle: page.carriedToTitle,
        carriedToHref: page.carriedToHref,
      });
      setReceipt(r);
      localStorage.setItem(LAST_RECEIPT_KEY, JSON.stringify(r));
      setStale(stale.filter((p) => p.pageId !== page.pageId));
    } catch (err) {
      setPhase('error');
    }
  };

  const markKeep = (page) => {
    const next = [...kept, page.pageId];
    setKept(next);
    localStorage.setItem(KEPT_KEY, JSON.stringify(next));
    setStale(stale.filter((p) => p.pageId !== page.pageId));
  };

  const alive = stale.length;

  return (
    <div className="graveyard-root">
      <h1 className="graveyard-headline">
        {alive ? `Your space showed ${scanned} pages. ${alive} are dead. Here is the proof.` : 'Nothing is dead here. Your space is alive.'}
      </h1>
      <p className="graveyard-contrast">One receipt, versus five messages.</p>

      {phase === 'reading-pulse' && (
        <p className="graveyard-state">Reading your space's pulse…</p>
      )}
      {phase === 'error' && (
        <div className="graveyard-state graveyard-state-error">
          Confluence stopped answering. The list will return when it does.
          <button type="button" onClick={loadPulse} className="retire-button">Retry the list</button>
        </div>
      )}
      {phase === 'success' && alive > 0 && (
        <ul className="graveyard-list">
          {stale.map((page) => (
            <li className="graveyard-item" key={page.pageId}>
              <span className="page-title">{page.pageTitle}</span>{' '}
              <span className="page-dates">last touched {page.lastViewed} · {page.staleDays} days dead</span>
              <button type="button" className="retire-button" onClick={() => retire(page)}>Retire</button>
              <button type="button" className="keep-button" onClick={() => markKeep(page)}>Keep</button>
            </li>
          ))}
        </ul>
      )}

      {receipt && <ReceiptCard receipt={receipt} />}
    </div>
  );
}

function ReceiptCard({ receipt }) {
  return (
    <div className="receipt-card">
      <div className="receipt-seal">RETIRED</div>
      <p className="receipt-label">Obituary receipt · RECIPIENT DEAD</p>
      <p className="page-title">{receipt.pageTitle}</p>
      <dl className="receipt-rows">
        <dt className="receipt-label">Author</dt>
        <dd className="page-dates">{receipt.authorValue}</dd>
        <dt className="receipt-label">Last read by</dt>
        <dd className="page-dates">{receipt.lastReaderValue}</dd>
        <dt className="receipt-label">Retired at</dt>
        <dd className="page-dates receipt-stamp">{receipt.retiredAtValue}</dd>
        <dt className="receipt-label">Carried forward to</dt>
        <dd className="page-dates">
          {receipt.carriedToValue}
          {receipt.carriedToHrefValue && (
            <a href={receipt.carriedToHrefValue} className="receipt-link">open successor →</a>
          )}
        </dd>
        <dt className="receipt-label">Proof of exchange</dt>
        <dd className="page-dates">{receipt.originEndpoint} · live resolver write, not a mock sentence</dd>
      </dl>
      <hr className="receipt-rule" />
      <p className="page-dates">This receipt is proof the page was retired and its content carried on. Verify before trusting the successor.</p>
    </div>
  );
}

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(<App />);
}