import { ATTRIBUTES, RANK_THRESHOLDS } from '../data/initialState';

const RANK_ORDER = ['E', 'D', 'C', 'B', 'A', 'S'];

function getSubRankProgress(xp) {
  const rank = (() => {
    let r = 'E';
    for (const [key, threshold] of Object.entries(RANK_THRESHOLDS)) {
      if (xp >= threshold) r = key;
    }
    return r;
  })();

  const rankIndex = RANK_ORDER.indexOf(rank);
  const nextRank = RANK_ORDER[rankIndex + 1] || null;
  const currentThreshold = RANK_THRESHOLDS[rank];
  const nextThreshold = nextRank ? RANK_THRESHOLDS[nextRank] : RANK_THRESHOLDS['S'];
  const xpIntoRank = xp - currentThreshold;
  const xpNeeded = nextThreshold - currentThreshold;
  const pct = nextRank ? Math.min((xpIntoRank / xpNeeded) * 100, 100) : 100;

  return { rank, nextRank, pct, xpIntoRank, xpNeeded };
}

const ATTR_COLORS = {
  INT: '#378ADD',
  STR: '#e05c5c',
  VIT: '#4caf82',
  AGI: '#e0a832',
  CHA: '#c45ce0',
  WIL: '#7F77DD',
};

function Stats({ state }) {
  const { attributes, player } = state;

  const totalXP = player.totalXP;
  const overallProgress = getSubRankProgress(totalXP);

  return (
    <div className="page stats-page">
      <div className="page-header">
        <h1 className="page-title">STATS</h1>
        <span className="page-subtitle">PLAYER PROFILE</span>
      </div>

      {/* Overall rank card */}
      <div className="overall-rank-card">
        <div className="rank-display">
          <div className="rank-circle">
            <span className="rank-letter">{player.overallRank}</span>
          </div>
          <div className="rank-info">
            <span className="rank-label">OVERALL RANK</span>
            <span className="rank-xp">{totalXP.toLocaleString()} XP</span>
            {overallProgress.nextRank && (
              <span className="rank-next">→ Rank {overallProgress.nextRank} in {overallProgress.xpNeeded - overallProgress.xpIntoRank} XP</span>
            )}
          </div>
        </div>
        <div className="rank-bar-track">
          <div
            className="rank-bar-fill overall-fill"
            style={{ width: `${overallProgress.pct}%` }}
          />
        </div>
      </div>

      {/* Streak */}
      <div className="streak-row">
        <span className="streak-label">CURRENT STREAK</span>
        <span className="streak-value">{player.streakCount} days</span>
      </div>

      {/* Attribute bars */}
      <div className="attrs-list">
        {ATTRIBUTES.map(({ id, label, description }) => {
          const data = attributes[id];
          const progress = getSubRankProgress(data.xp);
          const color = ATTR_COLORS[id];

          return (
            <div key={id} className="attr-row">
              <div className="attr-row-header">
                <div className="attr-row-left">
                  <span className="attr-row-id" style={{ color }}>{id}</span>
                  <div className="attr-row-labels">
                    <span className="attr-row-label">{label}</span>
                    <span className="attr-row-desc">{description}</span>
                  </div>
                </div>
                <div className="attr-row-right">
                  <span className="attr-row-rank" style={{ borderColor: color, color }}>{progress.rank}</span>
                  <span className="attr-row-xp">{data.xp} XP</span>
                </div>
              </div>
              <div className="attr-bar-track">
                <div
                  className="attr-bar-fill"
                  style={{ width: `${progress.pct}%`, background: color }}
                  role="progressbar"
                  aria-label={`${id} progress`}
                  aria-valuenow={progress.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
              {progress.nextRank && (
                <span className="attr-row-next">
                  {progress.xpNeeded - progress.xpIntoRank} XP to Rank {progress.nextRank}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Stats;
