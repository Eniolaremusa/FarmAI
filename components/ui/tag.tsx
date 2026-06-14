"use client"

interface TagProps {
  label: string
  selected: boolean
  onClick: () => void
  size?: 'default' | 'compact' | 'compactTight'
}

export function Tag({ label, selected, onClick, size = 'default' }: TagProps) {
  const isCompact = size === 'compact' || size === 'compactTight'
  const padding = size === 'compactTight' ? '4px 10px' : size === 'compact' ? '4px 12px' : '6px 12px'

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding,
        borderRadius: '20px',
        border: selected ? '1px solid #31F777' : '1px solid #E6E6E6',
        background: selected ? '#EEFFF3' : '#F5F5F5',
        color: selected ? '#038B36' : '#727272',
        fontSize: isCompact ? '13px' : '15px',
        fontWeight: selected ? 500 : 400,
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        fontFamily: 'inherit',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {label}
    </button>
  )
}
