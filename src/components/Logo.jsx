const LOGO = 'https://backend.winkbrowbar.com/uploads/media/wink-white-1778762033.svg'

// Blue badge (as on the poster) with the official wordmark, turned black via CSS
export default function Logo({ size = 120 }) {
  return (
    <div
      className="flex items-center justify-center rounded-full bg-wink"
      style={{ width: size, height: size }}
    >
      <img src={LOGO} alt="Wink Brow Bar" style={{ width: size * 0.68, filter: 'brightness(0)' }} className="h-auto" />
    </div>
  )
}
