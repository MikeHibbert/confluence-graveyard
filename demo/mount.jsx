// WHY (Father directive 15 Dec 2026 - every drive ends with a demo): serve.sh bundled the
// App component as the entry, so nothing mounted and capture timed out on .graveyard-item.
// This is the missing mount: the real App, with the demo stubs supplying context/receipts.
import { createRoot } from 'react-dom/client';
import App from './src/index.jsx';
createRoot(document.getElementById('root')).render(<App />);
