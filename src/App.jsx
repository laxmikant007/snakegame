import React from 'react'
import GameBoard from './components/GameBoard'
import Overlay from './components/Overlay'
import ScoreBoard from './components/ScoreBoard'
import MobileControls from './components/MobileControls'
import { useSnakeGame } from './hooks/useSnakeGame'

export default function App() {
  const { snake, food, score, highScore, status, startGame, changeDirection, GRID_SIZE } =
    useSnakeGame()

  return (
    <div className="app">
      <div className="game-container">
        <ScoreBoard score={score} highScore={highScore} />
        <div className="board-wrapper">
          <GameBoard snake={snake} food={food} gridSize={GRID_SIZE} />
          <Overlay
            status={status}
            score={score}
            highScore={highScore}
            onStart={startGame}
          />
        </div>
        <MobileControls onDirection={changeDirection} />
      </div>
    </div>
  )
}
