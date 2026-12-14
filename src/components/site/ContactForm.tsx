'use client'

import { useState, type FormEvent } from 'react'

type EnquiryResponse = {
  errors?: Array<{ message?: string }>
  message?: string
}

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setSubmitting(true)
    setError('')

    const value = (name: string) => String(form.get(name) ?? '').trim()
    const payload = {
      type: 'general',
      name: value('name'),
      email: value('email'),
      phone: value('phone'),
      company: value('company') || undefined,
      message: value('message'),
      consent: form.get('consent') === 'on',
    }

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = (await response.json()) as EnquiryResponse
      if (!response.ok) {
        const message = result.errors?.map((item) => item.message).filter(Boolean).join(' ') || result.message
        throw new Error(message || 'We could not send your message. Please try again.')
      }
      formElement.reset()
      setSent(true)
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return (
      <div className="contact-form-success" role="status" aria-live="polite">
        <span className="booking-step">MESSAGE RECEIVED</span>
        <h2>Thank you for getting in touch.</h2>
        <p>Your enquiry has been sent to our team. We’ll review it and contact you using the details you provided.</p>
        <button className="button button-dark" type="button" onClick={() => setSent(false)}>Send another message</button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="booking-step">SEND AN ENQUIRY</span>
        <h2>How can we help?</h2>
        <p>Complete the form and our team will get back to you.</p>
      </div>
      {error && <div className="booking-error" role="alert">{error}</div>}
      <div className="contact-form-fields">
        <label>Full name <span>*</span><input name="name" type="text" autoComplete="name" maxLength={120} required /></label>
        <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label>Phone number <span>*</span><input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="e.g. 059 000 0000" required /></label>
        <label>Company or organisation<input name="company" type="text" autoComplete="organization" maxLength={160} /></label>
        <label className="contact-form-wide">Your message <span>*</span><textarea name="message" rows={6} maxLength={4000} required placeholder="Tell us what you need help with..." /></label>
      </div>
      <label className="contact-form-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree that ProFix Tech may use these details to respond to my enquiry, in line with the <a href="/privacy-policy">Privacy Policy</a>. <b>*</b></span>
      </label>
      <div className="contact-form-submit">
        <p>We’ll only use your details to respond to your enquiry.</p>
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  )
}
