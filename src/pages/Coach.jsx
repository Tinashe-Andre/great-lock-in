const PLACEHOLDER_MESSAGES = [
  { role: 'system', text: 'Connection to The System unavailable. Phase 2 pending.' },
];

function Coach({ state }) {
  const { player, attributes } = state;

  // Find weakest attribute
  const weakest = Object.entries(attributes).sort((a, b) => a[1].xp - b[1].xp)[0];

  const contextLines = [
    `Player: ${player.name}`,
    `Rank: ${player.overallRank}`,
    `Total XP: ${player.totalXP}`,
    `Streak: ${player.streakCount} days`,
    `Weakest attribute: ${weakest[0]} (${weakest[1].xp} XP)`,
  ];

  return (
    <div className="page coach-page">
      <div className="page-header">
        <h1 className="page-title">COACH</h1>
        <span className="page-subtitle">THE SYSTEM</span>
      </div>

      {/* System status */}
      <div className="coach-status-banner">
        <div className="coach-status-dot offline" />
        <span className="coach-status-text">THE SYSTEM — OFFLINE</span>
        <span className="coach-status-phase">PHASE 2</span>
      </div>

      {/* Chat window */}
      <div className="chat-window" role="log" aria-live="polite" aria-label="System messages">
        {/* System intro message */}
        <div className="chat-message system-msg">
          <span className="chat-sender">THE SYSTEM</span>
          <p className="chat-text">
            AWS connection not established. I am operating in offline mode.
            Your data is being recorded. Phase 2 will activate the full interface.
          </p>
        </div>

        <div className="chat-message system-msg">
          <span className="chat-sender">THE SYSTEM</span>
          <p className="chat-text">
            Current assessment: {player.overallRank} rank. {player.totalXP} XP total.
            {weakest[1].xp === 0
              ? ` ${weakest[0]} has zero progress. Unacceptable.`
              : ` ${weakest[0]} is your weakest point. Address it.`}
          </p>
        </div>
      </div>

      {/* Player context display */}
      <div className="coach-context">
        <span className="coach-context-label">PLAYER CONTEXT</span>
        <div className="coach-context-lines">
          {contextLines.map((line, i) => (
            <span key={i} className="coach-context-line">{line}</span>
          ))}
        </div>
      </div>

      {/* Disabled input */}
      <div className="chat-input-area">
        <input
          className="chat-input"
          type="text"
          placeholder="Chat unavailable — Phase 2 pending"
          disabled
          aria-disabled="true"
          aria-label="Chat input, currently unavailable"
        />
        <button className="chat-send-btn" disabled aria-disabled="true">
          SEND
        </button>
      </div>
    </div>
  );
}

export default Coach;
