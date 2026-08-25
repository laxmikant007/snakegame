import React, { memo } from 'react'

const GameBoard = memo(function GameBoard({ snake, food, gridSize }) {
  const headKey = snake.length > 0 ? `${snake[0].x},${snake[0].y}` : ''
  const foodKey = `${food.x},${food.y}`
  const snakeSet = new Set(snake.map(s => `${s.x},${s.y}`))

  const cells = []
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const key = `${x},${y}`
      let cls = 'cell'
      if (key === headKey) cls += ' snake-head'
      else if (snakeSet.has(key)) cls += ' snake-body'
      if (key === foodKey) cls += ' food'
      cells.push(<div key={key} className={cls} />)
    }
  }

  return (
    <div className="game-board" style={{ '--grid-size': gridSize }}>
      {cells}
      <div className="scanlines" />
    </div>
  )
})

export default GameBoard
