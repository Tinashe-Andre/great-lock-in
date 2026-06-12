function Dashboard({ state }) {
  const { player, attributes } = state;

  const totalXP = player.totalXP;
  const rank = player.overallRank;

  // XP needed for next rank
  const RANK_THRESHOLDS = { E: 0, D: 500, C: 1500, B: 3500, A: 7000, S: 12000 };
  const RANK_ORDER = ['E', 'D', 'C', 'B', 'A', 'S'];
  const currentRankIndex = RANK_ORDER.indexOf(rank);
  const nextRank = RANK_ORDER[currentRankIndex + 1] || null;
  const currentThreshold = RANK_THRESHOLDS[rank];
  const nextThreshold = nextRank ? RANK_THRESHOLDS[nextRank] : RANK_THRESHOLDS['S'];
  const xpIntoRank = totalXP - currentThreshold;
  const xpNeeded = nextThreshold - currentThreshold;
  const progressPct = nextRank ? Math.min((xpIntoRank / xpNeeded) * 100, 100) : 100;

  const today = new Date().toISOString().split('T')[0];
  const completedToday = state.questHistory[today] || [];

  const systemMessages = [
    completedToday.length === 0 && "No quests completed today. Unacceptable.",
    completedToday.length > 0 && completedToday.length < state.quests.length &&
      `${completedToday.length} quest${completedToday.length > 1 ? 's' : ''} done. Finish the rest.`,
    completedToday.length === state.quests.length && "All quests completed. Maintain it.",
    player.streakCount >= 3 && `${player.streakCount} day streak. Do not stop.`,
    attributes.WIL.xp < attributes.INT.xp && attributes.WIL.xp < attributes.STR.xp &&
      "WIL is your lowest attribute. Fix it.",
  ].filter(Boolean);

  const systemMsg = systemMessages[0] || "The system is watching.";

  return (
    <div className="page dashboard-page">
      {/* Player Header */}
      <div className="player-header">
        <div className="player-rank-badge">{rank}</div>
        <div className="player-info">
          <h1 className="player-name">{player.name}</h1>
          <span className="player-title">{player.title} · {player.city}</span>
        </div>
        <div className="player-xp-total">
          <span className="xp-number">{totalXP.toLocaleString()}</span>
          <span className="xp-label">TOTAL XP</span>
        </div>
      </div>

      {/* Overall XP Bar */}
      <div className="xp-bar-section">
        <div className="xp-bar-header">
          <span className="xp-bar-label">RANK {rank} PROGRESS</span>
          <span className="xp-bar-value">
            {nextRank ? `${xpIntoRank} / ${xpNeeded} XP` : 'MAX RANK'}
          </span>
        </div>
        <div className="xp-bar-track">
          <div
            className="xp-bar-fill"
            style={{ width: `${progressPct}%` }}
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
        {nextRank && (
          <span className="xp-bar-next">Next rank: {nextRank}</span>
        )}
      </div>

      {/* The System Message */}
      <div className="system-panel">
        <span className="system-tag">THE SYSTEM</span>
        <p className="system-message">&ldquo;{systemMsg}&rdquo;</p>
      </div>

      {/* Today's Quests Preview */}
      <div className="section-header">
        <h2 className="section-title">TODAY&apos;S QUESTS</h2>
        <span className="section-meta">
          {completedToday.length}/{state.quests.length} COMPLETE
        </span>
      </div>

      <div className="quest-list">
        {state.quests.map((quest) => {
          const done = completedToday.includes(quest.id);
          return (
            <div key={quest.id} className={`quest-card ${done ? 'quest-done' : ''}`}>
              <div className="quest-card-left">
                <div className={`quest-status-dot ${done ? 'dot-done' : 'dot-pending'}`} />
                <span className="quest-title">{quest.title}</span>
              </div>
              <div className="quest-card-right">
                <span className="quest-attr">{quest.attribute}</span>
                <span className="quest-xp">+{quest.xp} XP</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attribute Snapshot */}
      <div className="section-header" style={{ marginTop: '2rem' }}>
        <h2 className="section-title">ATTRIBUTES</h2>
      </div>
      <div className="attr-grid">
        {Object.entries(attributes).map(([id, data]) => (
          <div key={id} className="attr-chip">
            <span className="attr-chip-id">{id}</span>
            <span className="attr-chip-xp">{data.xp} XP</span>
            <span className="attr-chip-rank">{data.rank}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
