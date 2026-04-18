import React from 'react'

export function Logo({ height = 48 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <img
        src="/lr8.png"
        alt="LR"
        style={{ height: `${height}px`, width: 'auto', display: 'block' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
          <span style={{ color: '#f3f4f6' }}>Lev</span>
          <span style={{ color: '#dc2626' }}>Rise</span>
        </div>
        <div style={{ fontSize: '0.6rem', letterSpacing: '3px', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', marginTop: '2px' }}>
          Marketing
        </div>
      </div>
    </div>
  )
}
