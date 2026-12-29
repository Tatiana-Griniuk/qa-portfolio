'use client'

import { useRef, useState } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { github, linkedin } from '@/lib/profile'

export default function ContactForm() {
  const [captchaToken, setCaptchaToken] = useState('')
  const captchaRef = useRef<HCaptcha>(null)
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [showModal, setShowModal] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('sending')

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '')
    formData.append('subject', 'New message from the QA portfolio')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (data.success) {
        setFormState('sent')
        form.reset()
        setCaptchaToken('')
        captchaRef.current?.resetCaptcha()
        setShowModal(true)
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 max-w-xl space-y-4">
        <input type="text" name="name" placeholder="Your name" required className="w-full" />
        <input type="email" name="email" placeholder="Your email" required className="w-full" />
        <textarea name="message" placeholder="Role, project or question" rows={4} required className="w-full resize-none" />
        <HCaptcha
          ref={captchaRef}
          sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false}
          onVerify={(token) => setCaptchaToken(token)}
        />
        <button
          type="submit"
          disabled={formState === 'sending' || formState === 'sent' || !captchaToken}
          className="w-full rounded-lg bg-primary-500 py-3 font-medium text-white transition hover:bg-primary-600 disabled:opacity-50"
        >
          {formState === 'sending' ? 'Sending...' : formState === 'sent' ? 'Sent' : 'Send message'}
        </button>
        {formState === 'error' && (
          <p className="text-center text-sm text-red-400">Something went wrong. Please email me directly.</p>
        )}
      </form>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="animate-in relative w-full max-w-md rounded-2xl border border-dark-700 bg-dark-900 p-8 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/20">
              <svg className="h-8 w-8 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="mb-2 text-2xl font-bold text-white">Thank you!</h3>
            <p className="mb-8 text-dark-400">Your message has been sent. I will get back to you soon.</p>
            <div className="mb-6 flex justify-center gap-4">
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#0A66C2] px-5 py-2.5 font-medium text-white transition hover:bg-[#004182]"
              >
                LinkedIn
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-dark-600 bg-dark-800 px-5 py-2.5 font-medium text-white transition hover:bg-dark-700"
              >
                GitHub
              </a>
            </div>
            <button onClick={() => setShowModal(false)} className="text-sm text-dark-500 transition hover:text-white">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
