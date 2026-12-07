import { useEffect, useRef, useState } from 'react'
import { FORMS } from '../data/forms'
import { submitForm, MAX_FILE_MB } from '../lib/submit'
import Field from './Field'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[0-9\s-]{10,16}$/

function validate(form, values) {
  const errors = {}
  for (const f of form.fields) {
    const v = values[f.name]
    if (f.required && (v === undefined || v === null || v === '')) {
      errors[f.name] = 'Required'
      continue
    }
    if (!v) continue
    if (f.type === 'select' && v === 'Other' && !String(values[`${f.name}Other`] || '').trim()) {
      errors[`${f.name}Other`] = 'Please specify'
    }
    if (f.type === 'email' && !EMAIL_RE.test(v)) errors[f.name] = 'Enter a valid email'
    if (f.type === 'tel' && !PHONE_RE.test(v)) errors[f.name] = 'Enter a valid WhatsApp number'
    if (f.type === 'file') {
      if (v.size > MAX_FILE_MB * 1024 * 1024) errors[f.name] = `Max ${MAX_FILE_MB}MB`
      else if (!/\.(pdf|docx?)$/i.test(v.name)) errors[f.name] = 'PDF or Word file only'
    }
  }
  return errors
}

const tabFromHash = () => {
  const h = window.location.hash.slice(1)
  return FORMS.some((f) => f.id === h) ? h : null
}

export default function Forms() {
  const [active, setActive] = useState(tabFromHash() || FORMS[0].id)
  const ref = useRef(null)

  useEffect(() => {
    const sync = () => {
      const t = tabFromHash()
      if (t) {
        setActive(t)
        ref.current?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const select = (id) => {
    setActive(id)
    history.replaceState(null, '', `#${id}`)
  }

  const form = FORMS.find((f) => f.id === active)

  return (
    <section ref={ref} id="join" className="scroll-mt-6 border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-extrabold uppercase sm:text-4xl">Be Part of the Story</h2>

        <div role="tablist" className="mt-12 grid grid-cols-3 border border-white/20">
          {FORMS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={active === f.id}
              onClick={() => select(f.id)}
              className={`px-1 py-4 text-[9px] font-bold uppercase tracking-[0.06em] transition sm:px-2 sm:text-xs sm:tracking-[0.18em] ${
                active === f.id ? 'bg-wink text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              {f.tab}
            </button>
          ))}
        </div>

        {/* key resets state when switching tabs */}
        <FormPanel key={form.id} form={form} />
      </div>
    </section>
  )
}

function FormPanel({ form }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(form.fields.filter((f) => f.type === 'checkbox').map((f) => [f.name, false])),
  )
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const onChange = (name, v) => {
    setValues((s) => ({ ...s, [name]: v }))
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form, values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('sending')
    try {
      // "Other" → send the typed text instead
      const payload = { ...values }
      for (const f of form.fields) {
        if (f.type === 'select' && payload[f.name] === 'Other') payload[f.name] = `Other: ${payload[`${f.name}Other`].trim()}`
        delete payload[`${f.name}Other`]
      }
      await submitForm(form.id, { ...payload, website: honeypot })
      setStatus('done')
    } catch (err) {
      console.error(err)
      setMessage('Something went wrong. Please try again or message us on WhatsApp.')
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="border border-t-0 border-white/20 px-6 py-16 text-center">
        <p className="text-2xl font-extrabold uppercase">Thank you</p>
        <p className="mx-auto mt-4 max-w-md text-sm text-white/70">{form.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-t-0 border-white/20 px-6 py-10 sm:px-10">
      <h3 className="text-xl font-bold uppercase tracking-wide">{form.title}</h3>
      <p className="mt-2 text-sm text-white/60">{form.blurb}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {form.fields.map((f) => (
          <Field
            key={f.name}
            f={f}
            value={values[f.name]}
            error={errors[f.name]}
            otherValue={values[`${f.name}Other`]}
            otherError={errors[`${f.name}Other`]}
            onChange={onChange}
          />
        ))}
      </div>

      {/* spam honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      {status === 'error' && <p className="mt-6 text-sm text-red-400">{message}</p>}

      <button type="submit" className="btn mt-10 w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : form.submit}
      </button>
    </form>
  )
}