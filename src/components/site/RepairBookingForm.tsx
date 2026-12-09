'use client'

import { useState, type FormEvent } from 'react'

type BookingResponse = {
  doc?: { reference?: string }
  errors?: Array<{ message?: string }>
  message?: string
}

export function RepairBookingForm() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    setSubmitting(true)
    setError('')
    setReference('')

    const form = new FormData(event.currentTarget)
    const optional = (name: string) => {
      const value = String(form.get(name) ?? '').trim()
      return value || undefined
    }

    const payload = {
      customerName: optional('customerName'),
      phone: optional('phone'),
      email: optional('email'),
      deviceType: optional('deviceType'),
      brand: optional('brand'),
      model: optional('model'),
      issueCategory: optional('issueCategory'),
      issueDescription: optional('issueDescription'),
      serviceMode: optional('serviceMode'),
      location: optional('location'),
      preferredDate: optional('preferredDate'),
      consent: form.get('consent') === 'on',
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = (await response.json()) as BookingResponse

      if (!response.ok) {
        const message = result.errors?.map((item) => item.message).filter(Boolean).join(' ') || result.message
        throw new Error(message || 'We could not submit your request. Please check the form and try again.')
      }

      setReference(result.doc?.reference || 'Your request has been received')
      formElement.reset()
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (reference) {
    return (
      <div className="booking-success" role="status" aria-live="polite">
        <span className="booking-step">REQUEST RECEIVED</span>
        <h2>Thank you. We have your request.</h2>
        <p>Our team will review the details and contact you to confirm the next step.</p>
        <div className="booking-reference">
          <span>YOUR BOOKING REFERENCE</span>
          <strong>{reference}</strong>
        </div>
        <p className="booking-small">Keep this reference and include it when you contact ProFix Tech about this booking.</p>
        <button className="button button-dark" type="button" onClick={() => setReference('')}>Submit another booking</button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="booking-form-heading">
        <span className="booking-step">01 / YOUR DETAILS</span>
        <h2>Let’s get your device checked.</h2>
        <p>Tell us a little about yourself and the device. We’ll contact you to confirm the booking.</p>
      </div>

      {error && <div className="booking-error" role="alert">{error}</div>}

      <div className="booking-fields">
        <label>
          Full name <span>*</span>
          <input name="customerName" type="text" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Phone number <span>*</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="e.g. 059 000 0000" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Device type <span>*</span>
          <select name="deviceType" defaultValue="" required>
            <option value="" disabled>Select device type</option>
            <option value="phone">Mobile phone</option>
            <option value="iphone">iPhone</option>
            <option value="laptop">Laptop</option>
            <option value="desktop">Desktop computer</option>
            <option value="printer">Printer</option>
            <option value="other">Other electronics</option>
          </select>
        </label>
        <label>
          Brand
          <input name="brand" type="text" maxLength={80} placeholder="e.g. Apple, HP, Dell, Samsung" />
        </label>
        <label>
          Model
          <input name="model" type="text" maxLength={120} placeholder="e.g. iPhone 13 Pro, EliteBook 840 G5" />
        </label>
        <label>
          Main issue
          <select name="issueCategory" defaultValue="">
            <option value="">Choose an issue (optional)</option>
            <option value="screen">Cracked or faulty screen</option>
            <option value="no-power">Will not power on</option>
            <option value="charging">Charging problem</option>
            <option value="water">Water damage</option>
            <option value="software">Software or OS issue</option>
            <option value="data-recovery">Data recovery</option>
            <option value="board-level">Motherboard or board-level fault</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          Preferred service
          <select name="serviceMode" defaultValue="drop-off">
            <option value="drop-off">Drop off at workshop</option>
            <option value="pickup">Pickup / on-site visit (subject to availability)</option>
          </select>
        </label>
        <label>
          Your location
          <select name="location" defaultValue="">
            <option value="">Select location (optional)</option>
            <option value="accra">Accra</option>
            <option value="bolgatanga">Bolgatanga</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          Preferred date
          <input name="preferredDate" type="date" min={new Date().toISOString().slice(0, 10)} />
        </label>
        <label className="booking-wide">
          Describe the problem <span>*</span>
          <textarea name="issueDescription" rows={5} maxLength={4000} required placeholder="What happened? When did the problem start? Have you tried anything already?" />
        </label>
      </div>

      <label className="booking-consent">
        <input type="checkbox" name="consent" required />
        <span>I agree that ProFix Tech may use the details I provide to respond to and manage this repair request. <span>*</span></span>
      </label>

      <div className="booking-submit-row">
        <p>Submitting this form does not confirm a repair appointment or final price. Our team will contact you first.</p>
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Send booking request'} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  )
}
