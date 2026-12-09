import { zodResolver } from '@hookform/resolvers/zod'
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageCta } from '@/components/ui/PageCta'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { usePageMeta } from '@/hooks/usePageMeta'
import { assets } from '@/lib/assets'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  subject: z.string().trim().min(3, 'Please tell us what your enquiry is about.'),
  message: z.string().trim().min(10, 'Please include a short message (at least 10 characters).'),
})

type ContactFormValues = z.infer<typeof contactSchema>

const inputStyles =
  'mt-1.5 w-full rounded-xl border border-line bg-surface/65 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-navy-500 focus:bg-white focus:outline-none'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialSubject = searchParams.get('subject') ?? ''
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle')

  usePageMeta({
    title: 'Contact Us — RoboMetrics Academy',
    description:
      'Get in touch with RoboMetrics Academy in Lagos, Nigeria for school robotics programs, workshops, kits, and general enquiries.',
  })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      subject: initialSubject,
      message: '',
    },
  })

  useEffect(() => {
    if (initialSubject) {
      setValue('subject', initialSubject)
    }
  }, [initialSubject, setValue])

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState('submitting')

    try {
      const ajaxEndpoint = site.formEndpoint.replace(
        'https://formsubmit.co/',
        'https://formsubmit.co/ajax/',
      )

      const response = await fetch(ajaxEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          'Full Name': values.fullName,
          email: values.email,
          'Phone Number': values.phone || 'Not provided',
          Subject: values.subject,
          Message: values.message,
          _subject: `RoboMetrics Academy: ${values.subject}`,
          _cc: site.formCc,
          _template: 'table',
        }),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setSubmitState('sent')
      reset({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="We Would Love To Hear From You"
        title="Get In"
        highlight="Touch"
        description="Have questions about RoboMetrics Academy or want to bring robotics and coding programs to your school? We are ready to hear from you."
        breadcrumb="Contact Us"
        image={assets.pageHeroes.contact}
        imageAlt="Students engaging in a RoboMetrics Academy robotics session"
      />

      {/* Contact Info + Form */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Contact RoboMetrics"
              title={
                <>
                  Let&apos;s Start A <span className="text-accent">Conversation</span>
                </>
              }
              description="Reach out to us for school partnerships, robotics kits, workshops, or general questions."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Contact Details Panel */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-panel border border-line bg-surface p-7 sm:p-8">
                <h3 className="text-xl font-extrabold tracking-[-0.02em] text-navy-600">
                  Contact Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Prefer a direct call or email? Use any of the channels below during our operating
                  hours.
                </p>

                <ul className="mt-7 space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-accent shadow-sm">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-ink">Our Location</h4>
                      <p className="mt-0.5 text-sm text-muted">{site.contact.location}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-accent shadow-sm">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-ink">Phone Number</h4>
                      <a
                        href={site.contact.phoneHref}
                        className="mt-0.5 inline-block text-sm font-medium text-navy-700 transition-colors hover:text-accent"
                      >
                        {site.contact.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-accent shadow-sm">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-ink">Email Address</h4>
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="mt-0.5 inline-block break-all text-sm font-medium text-navy-700 transition-colors hover:text-accent"
                      >
                        {site.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-accent shadow-sm">
                      <Clock className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-ink">Working Hours</h4>
                      <p className="mt-0.5 text-sm text-muted">{site.contact.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
                    Follow RoboMetrics
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={site.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-semibold text-navy-700 transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      Instagram
                    </a>
                    <a
                      href={site.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-semibold text-navy-700 transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-panel border border-line bg-white p-7 shadow-card sm:p-9">
                <h3 className="text-xl font-extrabold tracking-[-0.02em] text-navy-600 sm:text-2xl">
                  Send Us A Message
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Fill in the form below and our team will respond as soon as possible.
                </p>

                {submitState === 'sent' ? (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-950"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
                      <div>
                        <h4 className="font-bold text-emerald-950">Message received</h4>
                        <p className="mt-1 text-sm leading-relaxed text-emerald-900/80">
                          Thank you for reaching out to RoboMetrics Academy. Our team will get back
                          to you shortly.
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSubmitState('idle')}
                          className="mt-4"
                        >
                          Send another message
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                    {submitState === 'error' ? (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                      >
                        We couldn&apos;t send your message automatically right now. Please try
                        again or email us directly at{' '}
                        <a
                          href={`mailto:${site.contact.email}`}
                          className="font-semibold underline"
                        >
                          {site.contact.email}
                        </a>
                        .
                      </div>
                    ) : null}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-fullName" className="block text-xs font-bold tracking-wide text-ink uppercase">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          {...register('fullName')}
                          className={cn(inputStyles, errors.fullName && 'border-red-400')}
                        />
                        {errors.fullName ? (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.fullName.message}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold tracking-wide text-ink uppercase">
                          Email Address <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          {...register('email')}
                          className={cn(inputStyles, errors.email && 'border-red-400')}
                        />
                        {errors.email ? (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.email.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold tracking-wide text-ink uppercase">
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="e.g. 0703 000 0000"
                          {...register('phone')}
                          className={inputStyles}
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-bold tracking-wide text-ink uppercase">
                          Subject <span className="text-accent">*</span>
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          placeholder="What is your enquiry about?"
                          aria-invalid={Boolean(errors.subject)}
                          {...register('subject')}
                          className={cn(inputStyles, errors.subject && 'border-red-400')}
                        />
                        {errors.subject ? (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.subject.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-bold tracking-wide text-ink uppercase">
                        Your Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell us about your school, students, or what you would like to build..."
                        aria-invalid={Boolean(errors.message)}
                        {...register('message')}
                        className={cn(inputStyles, 'resize-y', errors.message && 'border-red-400')}
                      />
                      {errors.message ? (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.message.message}
                        </p>
                      ) : null}
                    </div>

                    <Button type="submit" size="lg" disabled={submitState === 'submitting'}>
                      {submitState === 'submitting' ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="size-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Embedded Map */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Find Us"
              title={
                <>
                  Visit <span className="text-accent">RoboMetrics Academy</span>
                </>
              }
              description="Serving schools, educators, and young innovators across Lagos State, Nigeria."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-panel border border-line bg-white p-2 shadow-card">
              <iframe
                title="RoboMetrics Academy — Lagos, Nigeria Map"
                src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[340px] w-full rounded-[calc(var(--radius-panel)-0.35rem)] border-0 sm:h-[400px]"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <PageCta
        tone="navy"
        eyebrow="Direct Email"
        title="Ready To Connect With Us?"
        description="We welcome questions from schools, parents, educators, and partners. Reach out directly anytime."
        primaryLabel="Email Us Directly"
        primaryHref={`mailto:${site.contact.email}`}
      />
    </>
  )
}
