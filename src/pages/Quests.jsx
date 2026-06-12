const ATTR_COLORS = {
  INT: '#378ADD',
  STR: '#e05c5c',
  VIT: '#4caf82',
  AGI: '#e0a832',
  CHA: '#c45ce0',
  WIL: '#7F77DD',
};

function Quests({ state }) {
  const { quests, questHistory } = state;

  const today = new Date().toISOString().split('T')[0];
  const completedToday = questHistory[today] || [];

  const completedCount = completedToday.length;
  const totalXPAvailable = quests.reduce((sum, q) => sum + q.xp, 0);
  const earnedXP = quests
    .filter((q) => completedToday.includes(q.id))
    .reduce((sum, q) => sum + q.xp, 0);

  return (
    <div className="page quests-page">
      <div className="page-header">
        <h1 className="page-title">QUESTS</h1>
        <span className="page-subtitle">DAILY OBJECTIVES</span>
      </div>

      {/* Summary bar */}
      <div className="quest-summary">
        <div className="quest-summary-stat">
          <span className="qs-value">{completedCount}/{quests.length}</span>
          <span className="qs-label">COMPLETED</span>
        </div>
        <div className="quest-summary-divider" />
        <div className="quest-summary-stat">
          <span className="qs-value">{earnedXP}/{totalXPAvailable}</span>
          <span className="qs-label">XP EARNED</span>
        </div>
        <div className="quest-summary-divider" />
        <div className="quest-summary-stat">
          <span className="qs-value">{quests.length - completedCount}</span>
          <span className="qs-label">REMAINING</span>
        </div>
      </div>

      {/* Quest cards */}
      <div className="quest-full-list">
        {quests.map((quest) => {
          const done = completedToday.includes(quest.id);
          const color = ATTR_COLORS[quest.attribute];

          return (
            <div key={quest.id} className={`quest-full-card ${done ? 'quest-full-done' : ''}`}>
              <div className="quest-full-top">
                <div className="quest-full-left">
                  <div
                    className="quest-check"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Mark ${quest.title} as complete`}
                    tabIndex={0}
                  >
                    {done && <span className="quest-check-mark">✓</span>}
                  </div>
                  <span className="quest-full-title">{quest.title}</span>
                </div>
                <span
                  className="quest-full-attr"
                  style={{ color, borderColor: color }}
                >
                  {quest.attribute}
                </span>
              </div>
              <div className="quest-full-bottom">
                <span className="quest-reward">+{quest.xp} XP on complete</span>
                <span className="quest-penalty">−{quest.penalty} XP penalty</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="quests-note">Quest completion coming in next phase.</p>
    </div>
  );
}

export default Quests;
