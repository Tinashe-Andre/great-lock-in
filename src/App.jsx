import { useState } from 'react';
import { initialState } from './data/initialState';
import Dashboard from './pages/Dashboard';
import Stats from './pages/Stats';
import Quests from './pages/Quests';
import Coach from './pages/Coach';
import Rank from './pages/Rank';
import './App.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'stats',     label: 'Stats',     icon: '◈' },
  { id: 'quests',    label: 'Quests',    icon: '◉' },
  { id: 'coach',     label: 'Coach',     icon: '◎' },
  { id: 'rank',      label: 'Rank',      icon: '◆' },
];

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem('great-lock-in-state');
      return saved ? JSON.parse(saved) : initialState;
    } catch {
      return initialState;
    }
  });

  const renderPage = () => {
    const props = { state, setState };
    switch (activePage) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'stats':     return <Stats {...props} />;
      case 'quests':    return <Quests {...props} />;
      case 'coach':     return <Coach {...props} />;
      case 'rank':      return <Rank {...props} />;
      default:          return <Dashboard {...props} />;
    }
  };

  return (
    <div className="app-shell">
      <main className="app-main">
        {renderPage()}
      </main>

      <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? 'nav-active' : ''}`}
            onClick={() => setActivePage(item.id)}
            aria-label={item.label}
            aria-current={activePage === item.id ? 'page' : undefined}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
