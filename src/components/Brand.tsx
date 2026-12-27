export function Brand() {
  return <span className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-ink">
    <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="h-10 w-auto" />
    Safarive
  </span>
}
