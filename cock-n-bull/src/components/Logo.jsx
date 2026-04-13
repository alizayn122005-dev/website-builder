/* Cock 'N' Bull — original brand logo with transparent background */
export default function Logo({ size = 64, className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="Cock 'N' Bull logo"
      draggable={false}
      className={`select-none object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
