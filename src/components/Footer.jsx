import { useState } from 'react'
import Logo from './Logo'

// Falls back to serif text if the image file is missing
function PressLogo({ name, file }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="font-serif text-sm italic text-black/70">{name}</span>
  return (
    <img
      src={file}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-[36px] w-[90px] shrink-0 object-contain sm:h-[52px] sm:w-[140px] sm:scale-[1.3] lg:h-[48px] lg:w-[160px] lg:scale-[1.65]"
    />
  )
}

// Press logos served from the winkbrowbar.com backend
const M = 'https://backend.winkbrowbar.com/uploads/media/'
const PRESS = [
  ['Allure', M + 'Press_-_Allure_8789bca4-37c8-41c2-bf71-1636b87a68ef-1776174306.png'],
  ['Vogue', M + 'Press_-_Vogue_808869fa-2278-4e82-b645-f7aadd689448-1776174057.png'],
  ['Cosmopolitan', M + 'Press_-_Cosmo_f7817503-4326-416f-a935-37d94e1277cd-1776174057.png'],
  ["Harper's Bazaar", M + 'Press_-_Bazaar_7df00e37-c8c5-4449-a5ce-9dea7ce378e4-1776174057.png'],
  ['The Hollywood Reporter', M + 'The-hollywood-reporter-vector-logo_copy_1_1-1776174127.png'],
  ['Glamour', M + 'Press_-_Glamour_1_c5fe5c88-937c-4aed-8b01-ac0a8bbc816c-1776174056.png'],
  ['New York Magazine', M + 'Press_-_New_York_8309d9a7-5b0c-4986-9454-5766890a7d54-1776174057.png'],
  ['Refinery29', M + 'Press_-_Refinery29_36076c00-bb1c-494a-8f0d-597dbafb8309-1776174056.png'],
  ['Condé Nast Traveler', M + 'Press_-_CN_Traveler_08df8f99-0913-44bd-b02a-7c2675e3e14c-1776174057.png'],
  ['Town & Country', M + 'Press_-_Town_Country_1_05ab0cb6-b8de-41de-9033-a58a07ebb8bb-1776174056.png'],
]

export default function Footer() {
  return (
    <footer>
      <div className="flex flex-col items-center gap-5 overflow-hidden bg-white px-6 py-8 text-black lg:flex-row lg:gap-12 lg:pl-12 lg:pr-0">
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.3em]">As featured in</p>
        <div className="relative w-full flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          {/* list rendered twice; animation shifts by -50% for a seamless loop */}
          <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
            {[...PRESS, ...PRESS].map(([name, file], i) => (
              <li key={i} aria-hidden={i >= PRESS.length} className="flex shrink-0 items-center justify-center px-5 sm:px-8 lg:px-12">
                <PressLogo name={name} file={file} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
        <Logo size={64} />
        <p className="text-[10px] uppercase tracking-[0.15em] text-white/50 sm:text-[11px] sm:tracking-[0.25em]">Wink Brow Bar · New York → Islamabad</p>
        <a href="https://winkbrowbar.com" className="text-xs text-white/60 underline-offset-4 hover:text-wink hover:underline">
          winkbrowbar.com
        </a>
        <p className="text-[10px] text-white/30">© {new Date().getFullYear()} Wink Brow Bar. Part of Embrowerment®.</p>
      </div>
    </footer>
  )
}