import { useState } from 'react'
import { ArrowRightIcon, CheckIcon } from '../common/Icons.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function NewsletterForm({ tone = 'dark' }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = email.trim()
    if (!value) {
      setError('Please enter your email address.')
      setSubmitted(false)
      return
    }
    if (!emailPattern.test(value)) {
      setError('Please enter a valid email address.')
      setSubmitted(false)
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <div className={`newsletter-form newsletter-form--${tone}`}>
      <form onSubmit={handleSubmit} noValidate>
        <label className="visually-hidden" htmlFor="newsletter-email">
          Email address
        </label>
        <div className="newsletter-form__row">
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError('')
              if (submitted) setSubmitted(false)
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
          />
          <button className="button button--gold" type="submit">
            Join the list
            <ArrowRightIcon />
          </button>
        </div>
      </form>
      {error ? (
        <p className="form-error" id="newsletter-error" role="alert">
          {error}
        </p>
      ) : null}
      {submitted ? (
        <p className="form-success" role="status">
          <CheckIcon />
          Thank you. This is a demonstration — no email was sent and your address was not stored.
        </p>
      ) : (
        <p className="newsletter-form__note" id="newsletter-note">
          Demonstration interface only. No mailing list is connected.
        </p>
      )}
    </div>
  )
}
