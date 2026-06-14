"use client"

import { useState } from 'react'

const STUB_ADDRESSES = [
  "1842 County Road F, Ames, Iowa 50010",
  "4521 Prairie Lane, Des Moines, Iowa 50301",
  "892 Harvest Drive, Story City, Iowa 50248",
  "3301 Farmstead Road, Ames, Iowa 50011",
  "7720 Section Line Road, Nevada, Iowa 50201",
]

export function AddressAutocomplete({
  value,
  onChange,
}: {
  value: string
  onChange: (val: string) => void
}) {
  const [open, setOpen] = useState(false)

  const filtered = value.length > 0
    ? STUB_ADDRESSES.filter(a =>
        a.toLowerCase().includes(value.toLowerCase())
      )
    : STUB_ADDRESSES

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <input
        type="text"
        value={value}
        placeholder="Enter your farm address"
        onChange={(e) => {
          onChange(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        style={{
          width: '100%',
          height: '40px',
          padding: '0 16px',
          border: '1px solid #E6E6E6',
          borderRadius: '20px',
          fontSize: '15px',
          color: value ? '#1A1A1A' : '#A3A3A3',
          background: '#F5F5F5',
          outline: 'none',
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />
      {open && filtered.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '48px',
          left: 0,
          right: 0,
          background: '#FFFFFF',
          border: '1px solid #E6E6E6',
          borderRadius: '12px',
          zIndex: 500,
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
          overflow: 'hidden',
        }}>
          {filtered.map((addr) => (
            <div
              key={addr}
              onMouseDown={(e) => {
                e.preventDefault()
                onChange(addr)
                setOpen(false)
              }}
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                color: '#1A1A1A',
                cursor: 'pointer',
                borderBottom: '1px solid #F5F5F5',
              }}
              onMouseEnter={e =>
                (e.currentTarget.style.background = '#F5F5F5')
              }
              onMouseLeave={e =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              {addr}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
