export default function Field({ f, value, error, onChange, otherValue, otherError }) {
  const id = `f-${f.name}`
  const err = error && <p className="mt-1.5 text-xs text-red-400">{error}</p>

  if (f.type === 'checkbox') {
    return (
      <div className="sm:col-span-2">
        <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-white/75">
          <input
            id={id}
            type="checkbox"
            checked={!!value}
            onChange={(e) => onChange(f.name, e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-wink)]"
          />
          {f.label}
        </label>
        {err}
      </div>
    )
  }

  const label = (
    <label htmlFor={id} className="label">
      {f.label} {f.required && <span className="text-wink">*</span>}
    </label>
  )

  if (f.type === 'select') {
    return (
      <div>
        {label}
        <select id={id} className="field" value={value || ''} onChange={(e) => onChange(f.name, e.target.value)}>
          <option value="" disabled>Select…</option>
          {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        {err}
        {value === 'Other' && (
          <>
            <input
              type="text"
              className="field mt-3"
              placeholder="Please specify"
              value={otherValue || ''}
              onChange={(e) => onChange(`${f.name}Other`, e.target.value)}
              autoFocus
            />
            {otherError && <p className="mt-1.5 text-xs text-red-400">{otherError}</p>}
          </>
        )}
      </div>
    )
  }

  if (f.type === 'file') {
    return (
      <div className="sm:col-span-2">
        {label}
        <label
          htmlFor={id}
          className="flex cursor-pointer items-center justify-between border border-dashed border-white/30 px-4 py-4 text-sm text-white/60 transition hover:border-wink"
        >
          <span className="truncate">{value?.name || 'Choose a file'}</span>
          <span className="ml-4 shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-wink">Browse</span>
        </label>
        <input
          id={id}
          type="file"
          accept={f.accept}
          className="sr-only"
          onChange={(e) => onChange(f.name, e.target.files?.[0] || null)}
        />
        {err}
      </div>
    )
  }

  return (
    <div>
      {label}
      <input
        id={id}
        type={f.type}
        className="field"
        value={value || ''}
        placeholder={f.placeholder}
        autoComplete={f.autoComplete}
        onChange={(e) => onChange(f.name, e.target.value)}
      />
      {err}
    </div>
  )
}