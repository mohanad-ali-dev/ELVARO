import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SearchIcon, CloseIcon, ArrowRightIcon } from '../common/Icons.jsx'
import { SearchOverlayContent } from './SearchOverlay.jsx'

export default function SearchDialogTrigger({ className = '' }) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      window.setTimeout(() => inputRef.current?.focus(), 30)
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const submit = (event) => {
    event.preventDefault()
    const value = query.trim()
    setOpen(false)
    setQuery('')
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
  }

  return (
    <>
      <button
        type="button"
        className={`icon-button ${className}`.trim()}
        aria-label="Search the collection"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
      </button>
      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-label="Search ÉLVARO"
        onCancel={(event) => {
          event.preventDefault()
          setOpen(false)
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false)
        }}
      >
        <div className="search-dialog__inner">
          <div className="search-dialog__top">
            <p className="eyebrow">SEARCH THE COLLECTION</p>
            <button
              type="button"
              className="icon-button"
              aria-label="Close search"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <form className="search-dialog__form" onSubmit={submit} role="search">
            <SearchIcon size={26} />
            <label className="visually-hidden" htmlFor="site-search">
              Search products
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              placeholder="Search by name or description"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" className="button button--dark" aria-label="Submit search">
              <ArrowRightIcon />
            </button>
          </form>
          <SearchOverlayContent query={query} onNavigate={() => setOpen(false)} />
          <p className="search-dialog__note">
            Search is applied on the Shop page together with all active filters.
          </p>
        </div>
      </dialog>
    </>
  )
}

export function SearchLinkFallback() {
  return (
    <Link className="icon-button" to="/shop" aria-label="Shop all products">
      <SearchIcon />
    </Link>
  )
}
