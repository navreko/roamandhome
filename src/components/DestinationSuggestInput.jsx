import { useEffect, useId, useMemo, useRef, useState } from 'react'

export function DestinationSuggestInput({
  id,
  value,
  onChange,
  options,
  placeholder,
  onEnter,
  autoComplete = 'off',
  className = '',
  'aria-label': ariaLabel,
  inputClassName = '',
  required = false,
}) {
  const listId = useId()
  const rootRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase()
    if (!q) return []
    return options
      .filter((name) => name.toLowerCase().includes(q))
      .slice(0, 8)
  }, [value, options])

  useEffect(() => {
    const onDoc = (mousedownEvent) => {
      if (rootRef.current?.contains(mousedownEvent.target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const pick = (name) => {
    onChange(name)
    setOpen(false)
    setActiveIndex(-1)
  }

  const showList = open && filtered.length > 0

  return (
    <div
      className={`dest-suggest${className ? ` ${className}` : ''}`}
      ref={rootRef}
    >
      <input
        id={id}
        type="text"
        className={inputClassName}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setOpen(true)
          setActiveIndex(-1)
        }}
        onFocus={() => {
          if (value.trim()) setOpen(true)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            if (showList && activeIndex >= 0 && filtered[activeIndex]) {
              e.preventDefault()
              pick(filtered[activeIndex])
              return
            }
            onEnter?.(e)
          }
          if (e.key === 'ArrowDown' && filtered.length) {
            e.preventDefault()
            setOpen(true)
            setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
          }
          if (e.key === 'ArrowUp' && filtered.length) {
            e.preventDefault()
            setActiveIndex((i) => Math.max(i - 1, 0))
          }
          if (e.key === 'Escape') {
            setOpen(false)
          }
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        aria-expanded={showList}
        aria-controls={showList ? listId : undefined}
        aria-autocomplete="list"
        autoComplete={autoComplete}
        required={required}
        role="combobox"
      />
      {showList ? (
        <ul className="dest-suggest__list" id={listId} role="listbox">
          {filtered.map((name, index) => (
            <li key={name} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className={index === activeIndex ? 'is-active' : ''}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(name)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}