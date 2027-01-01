export default function Field({ label, error, variant = 'default', ...props }) {
  const brandStyles =
    variant === 'brand'
      ? 'border-[#dfe2d8] bg-[#fdfdfa] text-[#29332b] placeholder:text-[#a0a59d] focus:border-[#8da657] focus:ring-[#8da657]/20'
      : 'border-slate-300 text-slate-900 focus:ring-indigo-500'

  const errorStyles =
    error
      ? 'border-[#d7775c] focus:border-[#d7775c] focus:ring-[#d7775c]/20'
      : ''

  const labelStyles =
    variant === 'brand'
      ? 'text-[12px] font-medium text-[#59645a]'
      : 'text-sm font-medium text-slate-700'

  return (
    <label className="block">
      <span className={labelStyles}>{label}</span>
      <input
        {...props}
        aria-invalid={Boolean(error)}
        className={`mt-1.5 min-h-11 w-full rounded-xl border px-3.5 py-2.5 text-[13px] outline-none transition-colors focus:ring-4 ${brandStyles} ${errorStyles}`}
      />
      {error && (
        <span role="alert" className="mt-1.5 block text-xs text-[#a24f37]">
          {error}
        </span>
      )}
    </label>
  )
}