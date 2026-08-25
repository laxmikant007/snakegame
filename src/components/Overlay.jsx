import React from 'react'

export default function Overlay({ status, score, highScore, onStart }) {
  if (status === 'running') return null

  return (
    <div className="overlay">
      {status === 'idle' && (
        <div className="overlay-content">
          <div className="title-block">
            <h1 className="game-title">SNAKE</h1>
            <p className="game-subtitle">DIGITAL EDITION</p>
          </div>
          <div className="controls-hint">
            <p>ARROW KEYS / WASD to move</p>
            <p>Mobile controls shown below</p>
          </div>
          <button className="btn-start" onClick={onStart}>
            START GAME
          </button>
        </div>
      )}

      {status === 'gameover' && (
        <div className="overlay-content">
          <h2 className="gameover-title">GAME OVER</h2>
          <div className="result-scores">
            <div className="result-score-item">
              <span className="result-label">SCORE</span>
              <span className="result-value">{score}</span>
            </div>
            <div className="result-divider" />
            <div className="result-score-item">
              <span className="result-label">BEST</span>
              <span className="result-value best">{highScore}</span>
            </div>
          </div>
          {score >= highScore && score > 0 && (
            <p className="new-record">NEW RECORD!</p>
          )}
          <button className="btn-start" onClick={onStart}>
            PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  )
}
