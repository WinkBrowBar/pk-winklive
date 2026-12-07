const URL = 'https://script.google.com/macros/s/AKfycbw3KlasUud9yTu4t_EoiF6DNud1gIcN3S3K62o4cWijUW1N3AZOB6NNzUIObjahBD71/exec'
export const MAX_FILE_MB = 5

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1])
    r.onerror = reject
    r.readAsDataURL(file)
  })

export async function submitForm(formId, values) {
  const payload = { form: formId, page: window.location.href, ...values }

  for (const [k, v] of Object.entries(values)) {
    if (v instanceof File) {
      payload[k] = { name: v.name, type: v.type || 'application/octet-stream', data: await toBase64(v) }
    }
  }

  // text/plain avoids a CORS preflight, which Apps Script doesn't handle
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  })
  const json = await res.json().catch(() => ({}))
  if (!json.ok) throw new Error(json.error || 'Submission failed')
  return json
}