import { useState, useEffect, useRef, useCallback } from 'react'

const GRID_SIZE = 20
const INITIAL_SPEED = 180
const MIN_SPEED = 60

const OPPOSITES = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' }
const KEY_MAP = {
  ArrowUp: 'UP', ArrowDown: 'DOWN', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT',
  w: 'UP', s: 'DOWN', a: 'LEFT', d: 'RIGHT',
  W: 'UP', S: 'DOWN', A: 'LEFT', D: 'RIGHT',
}

function getRandomFood(snake) {
  let pos
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snake.some(s => s.x === pos.x && s.y === pos.y))
  return pos
}

// Speed decreases 8ms per 10 points earned
const calcSpeed = (score) => Math.max(MIN_SPEED, INITIAL_SPEED - Math.floor(score / 10) * 8)

// Points per food = 10 base + 2 bonus per speed tier gained
const calcPoints = (score) => 10 + Math.floor((INITIAL_SPEED - calcSpeed(score)) / 8) * 2

export function useSnakeGame() {
  // Lazy-initialize refs so snake/food are consistent on first render
  const snakeRef = useRef(null)
  const foodRef = useRef(null)
  if (!snakeRef.current) {
    snakeRef.current = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
    foodRef.current = getRandomFood(snakeRef.current)
  }

  const [snake, setSnake] = useState(snakeRef.current)
  const [food, setFood] = useState(foodRef.current)
  const [score, setScore] = useState(0)
  const [status, setStatus] = useState('idle') // 'idle' | 'running' | 'gameover'
  const [highScore, setHighScore] = useState(
    () => parseInt(localStorage.getItem('snakeHighScore') || '0')
  )

  const scoreRef = useRef(0)
  const statusRef = useRef('idle')
  const dirRef = useRef('RIGHT')
  const nextDirRef = useRef('RIGHT')

  const tick = useCallback(() => {
    if (statusRef.current !== 'running') return

    // Commit queued direction
    const dir = nextDirRef.current
    dirRef.current = dir

    const currentSnake = snakeRef.current
    const head = currentSnake[0]
    let newHead

    switch (dir) {
      case 'UP':    newHead = { x: head.x, y: (head.y - 1 + GRID_SIZE) % GRID_SIZE }; break
      case 'DOWN':  newHead = { x: head.x, y: (head.y + 1) % GRID_SIZE }; break
      case 'LEFT':  newHead = { x: (head.x - 1 + GRID_SIZE) % GRID_SIZE, y: head.y }; break
      case 'RIGHT': newHead = { x: (head.x + 1) % GRID_SIZE, y: head.y }; break
      default:      newHead = { ...head }
    }

    // Check self-collision (exclude tail — it moves away this tick)
    if (currentSnake.slice(0, -1).some(s => s.x === newHead.x && s.y === newHead.y)) {
      statusRef.current = 'gameover'
      setStatus('gameover')
      setHighScore(prev => {
        const next = Math.max(prev, scoreRef.current)
        localStorage.setItem('snakeHighScore', String(next))
        return next
      })
      return
    }

    const ateFood = newHead.x === foodRef.current.x && newHead.y === foodRef.current.y
    const newSnake = ateFood
      ? [newHead, ...currentSnake]
      : [newHead, ...currentSnake.slice(0, -1)]

    snakeRef.current = newSnake
    setSnake([...newSnake])

    if (ateFood) {
      const pts = calcPoints(scoreRef.current)
      scoreRef.current += pts
      setScore(scoreRef.current)

      const newFood = getRandomFood(newSnake)
      foodRef.current = newFood
      setFood(newFood)
    }
  }, [])

  // Interval restarts whenever score changes (speed update) or status changes
  useEffect(() => {
    if (status !== 'running') return
    const id = setInterval(tick, calcSpeed(score))
    return () => clearInterval(id)
  }, [status, score, tick])

  const startGame = useCallback(() => {
    const initSnake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
    const initFood = getRandomFood(initSnake)

    snakeRef.current = initSnake
    foodRef.current = initFood
    scoreRef.current = 0
    dirRef.current = 'RIGHT'
    nextDirRef.current = 'RIGHT'
    statusRef.current = 'running'

    setSnake(initSnake)
    setFood(initFood)
    setScore(0)
    setStatus('running')
  }, [])

  const changeDirection = useCallback((dir) => {
    if (statusRef.current !== 'running') return
    if (OPPOSITES[dir] === dirRef.current) return
    nextDirRef.current = dir
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      const dir = KEY_MAP[e.key]
      if (dir) {
        e.preventDefault()
        changeDirection(dir)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [changeDirection])

  return { snake, food, score, highScore, status, startGame, changeDirection, GRID_SIZE }
}
