'use client'

import dynamic from 'next/dynamic'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { OWNER } from '@/lib/projects'
import type { ContactFormData } from '@/types'

const ContactShader = dynamic(() => import('@/components/canvas/ContactShader'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-s0" />,
})

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Use a valid email address.'),
  message: z.string().min(20, 'Message must be at least 20 characters.'),
})

export function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData): Promise<void> => {
    setSending(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Message failed')
      }

      setSent(true)
      reset()
    } catch (error: unknown) {
      setSubmitError('The contact route is ready, but email delivery needs a Resend API key.')
    } finally {
      setSending(false)
    }
  }

  const copyEmail = async (): Promise<void> => {
    await navigator.clipboard.writeText(OWNER.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section id="contact" className="section-base bg-void" role="region" aria-label="Contact form">
      <div className="absolute inset-0 opacity-50">
        <ContactShader />
      </div>
      <div className="relative z-10 mx-auto max-w-[1200px]">
        <SectionLabel index="06" title="Contact" />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-5xl font-black leading-none text-t0 md:text-display-l">Send a signal.</h2>
            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-t1">
              I am open to full-stack roles, internships, and AI/ML product work where measurable outcomes matter.
            </p>

            <button
              type="button"
              onClick={copyEmail}
              className="focus-ring mt-10 w-full border border-s2 bg-s0 p-5 text-left font-mono text-sm text-t0 transition-colors hover:border-signal sm:w-auto"
              data-cursor="hover"
              data-cursor-label="COPY"
            >
              <span className="mb-2 block text-[10px] uppercase tracking-widest text-signal">Email</span>
              {copied ? 'Copied' : OWNER.email}
            </button>

            <a
              href={`tel:${OWNER.phone.replace(/\s/g, '')}`}
              className="focus-ring mt-4 inline-flex w-full border border-s2 bg-s0 p-5 text-left font-mono text-sm text-t0 transition-colors hover:border-signal sm:w-auto"
              data-cursor="hover"
              data-cursor-label="CALL"
            >
              <span className="mr-4 block text-[10px] uppercase tracking-widest text-signal">Phone</span>
              {OWNER.phone}
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { label: 'GitHub', href: `https://github.com/${OWNER.github}` },
                { label: 'LinkedIn', href: `https://linkedin.com/in/${OWNER.linkedin}` },
                { label: 'Full Stack Resume', href: '/Dhaval_Kothari_Resume_Full_Stack_Developer.pdf' },
                { label: 'Data Science Resume', href: '/Dhaval_Kothari_Resume_AIML.pdf' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring border border-s3 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-t2 transition-colors hover:border-signal hover:text-signal"
                  data-cursor="hover"
                  data-cursor-label={item.label}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="border border-s2 bg-s0/90 p-6 backdrop-blur">
            {sent ? (
              <div className="grid min-h-[360px] place-items-center text-center">
                <div>
                  <div className="font-mono text-5xl text-signal">OK</div>
                  <div className="mt-4 font-display text-2xl font-black text-t0">Signal received.</div>
                  <p className="mt-2 font-serif text-t1">I will reply as soon as I can.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-t2">
                    Name
                  </label>
                  <input
                    id="name"
                    {...register('name')}
                    className="focus-ring w-full border border-s3 bg-void px-4 py-3 font-mono text-sm text-t0 outline-none transition-colors placeholder:text-t2 focus:border-signal"
                    placeholder="Your name"
                    data-cursor="text"
                  />
                  {errors.name ? <p className="mt-1 font-mono text-[10px] text-heat">{errors.name.message}</p> : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-t2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    className="focus-ring w-full border border-s3 bg-void px-4 py-3 font-mono text-sm text-t0 outline-none transition-colors placeholder:text-t2 focus:border-signal"
                    placeholder="you@example.com"
                    data-cursor="text"
                  />
                  {errors.email ? <p className="mt-1 font-mono text-[10px] text-heat">{errors.email.message}</p> : null}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-t2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    {...register('message')}
                    className="focus-ring w-full resize-none border border-s3 bg-void px-4 py-3 font-mono text-sm text-t0 outline-none transition-colors placeholder:text-t2 focus:border-signal"
                    placeholder="Tell me about the opportunity or project."
                    data-cursor="text"
                  />
                  {errors.message ? <p className="mt-1 font-mono text-[10px] text-heat">{errors.message.message}</p> : null}
                </div>

                {submitError ? <p className="font-mono text-[10px] text-gold">{submitError}</p> : null}

                <MagneticButton as="button" type="submit" disabled={sending} className="w-full" cursorLabel="SEND">
                  {sending ? 'Sending' : 'Send Signal'}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
