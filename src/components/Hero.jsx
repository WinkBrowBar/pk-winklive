import Logo from './Logo'

const LINKS = [
  ['Prebook', '#vip'],
  ['VIP Access', '#vip'],
  ['Collaborations', '#collab'],
  ['Careers', '#careers'],
]

export default function Hero() {
  return (
    <header className="flex min-h-[92vh] flex-col items-center justify-center px-6 py-16 text-center">
      <Logo size={128} />
      <h1 className="mt-10 text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-6xl">
        New York City,
        <br />
        Meet Islamabad.
      </h1>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-sm">
        The brow &amp; eye zone experts are coming.
      </p>
      <span className="my-10 block h-px w-24 bg-wink" />
      <p className="text-xl font-bold uppercase tracking-wider sm:text-2xl">Be part of the story</p>
      <nav className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 text-xs font-bold uppercase tracking-[0.2em] sm:flex sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-2">
        {LINKS.map(([label, href], i) => (
          <span key={label} className="flex items-center justify-center gap-3">
            {i > 0 && <span className="hidden text-white/40 sm:inline">-</span>}
            <a href={href} className="transition hover:text-wink">{label}</a>
          </span>
        ))}
      </nav>
    </header>
  )
}