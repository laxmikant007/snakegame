import React from 'react'

export default function ScoreBoard({ score, highScore }) {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">SCORE</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="score-divider" />
      <div className="score-item">
        <span className="score-label">BEST</span>
        <span className="score-value best">{highScore}</span>
      </div>
    </div>
  )
}
