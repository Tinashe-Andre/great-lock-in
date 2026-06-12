import { RANK_THRESHOLDS } from '../data/initialState';

const RANK_ORDER = ['E', 'D', 'C', 'B', 'A', 'S'];

const RANK_LABELS = {
  E: { name: 'Unranked', color: '#6b6b6b' },
  D: { name: 'Awakened', color: '#4caf82' },
  C: { name: 'Rising', color: '#378ADD' },
  B: { name: 'Contender', color: '#7F77DD' },
  A: { name: 'Elite', color: '#c45ce0' },
  S: { name: 'Shadow Monarch', color: '#e0a832' },
};

function Rank({ state }) {
  const { player, questHistory } = state;
  const currentRankIndex = RANK_ORDER.indexOf(player.overallRank);

  const totalXP = player.totalXP;

  // Milestone history — dates where XP thresholds were crossed
  const completedDays = Object.keys(questHistory).sort();

  return (
    <div className="page rank-page">
      <div className="page-header">
        <h1 className="page-title">RANK</h1>
        <span className="page-subtitle">PROGRESSION RECORD</span>
      </div>

      {/* Current rank hero */}
      <div className="rank-hero">
        <div className="rank-hero-circle">
          <span className="rank-hero-letter">{player.overallRank}</span>
        </div>
        <span className="rank-hero-name">{RANK_LABELS[player.overallRank].name}</span>
        <span className="rank-hero-xp">{totalXP.toLocaleString()} XP</span>
      </div>

      {/* Rank ladder */}
      <div className="rank-ladder">
        {RANK_ORDER.map((rank, index) => {
          const isUnlocked = index <= currentRankIndex;
          const isCurrent = rank === player.overallRank;
          const threshold = RANK_THRESHOLDS[rank];
          const label = RANK_LABELS[rank];

          return (
            <div
              key={rank}
              className={`rank-step ${isUnlocked ? 'rank-unlocked' : 'rank-locked'} ${isCurrent ? 'rank-current' : ''}`}
            >
              <div
                className="rank-step-badge"
                style={isCurrent ? { borderColor: label.color, color: label.color } : {}}
              >
                {rank}
              </div>
              <div className="rank-step-info">
                <span className="rank-step-name">{label.name}</span>
                <span className="rank-step-threshold">{threshold.toLocaleString()} XP required</span>
              </div>
              <div className="rank-step-status">
                {isCurrent && <span className="rank-current-tag">CURRENT</span>}
                {isUnlocked && !isCurrent && <span className="rank-done-tag">✓</span>}
                {!isUnlocked && <span className="rank-locked-tag">LOCKED</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity log */}
      <div className="section-header" style={{ marginTop: '2rem' }}>
        <h2 className="section-title">ACTIVITY LOG</h2>
        <span className="section-meta">{completedDays.length} DAYS</span>
      </div>

      {completedDays.length === 0 ? (
        <p className="rank-empty-log">No quest history recorded yet.</p>
      ) : (
        <div className="activity-log">
          {completedDays.slice(-10).reverse().map((date) => {
            const completed = questHistory[date] || [];
            return (
              <div key={date} className="activity-row">
                <span className="activity-date">{date}</span>
                <span className="activity-count">{completed.length} quests</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Rank;
