import React from 'react'

export default function MobileControls({ onDirection }) {
  const press = (dir) => (e) => {
    e.preventDefault()
    onDirection(dir)
  }

  return (
    <div className="mobile-controls">
      <div className="dpad">
        <div className="dpad-row">
          <button className="dpad-btn up" onPointerDown={press('UP')}>▲</button>
        </div>
        <div className="dpad-row middle">
          <button className="dpad-btn left" onPointerDown={press('LEFT')}>◄</button>
          <div className="dpad-center" />
          <button className="dpad-btn right" onPointerDown={press('RIGHT')}>►</button>
        </div>
        <div className="dpad-row">
          <button className="dpad-btn down" onPointerDown={press('DOWN')}>▼</button>
        </div>
      </div>
    </div>
  )
}
