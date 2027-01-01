export default function Field({
  label,
  error,
  variant = 'default',
  inputClassName = '',
  ...props
}) {
  const isBrand = variant === 'brand'

  const labelStyles = isBrand
    ? 'text-[12px] font-medium text-[#59645a]'
    : 'text-sm font-medium text-slate-700'

  const inputStyles = isBrand
    ? 'mt-1.5 min-h-11 w-full rounded-xl border px-3.5 py-2.5 text-[13px] text-[#29332b] outline-none transition-colors focus:ring-4'
    : 'mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2'

  const borderStyles = error
    ? isBrand
      ? 'border-[#d7775c] focus:border-[#d7775c] focus:ring-[#d7775c]/20'
      : 'border-red-400 focus:ring-red-500'
    : isBrand
      ? 'border-[#dfe2d8] bg-[#fdfdfa] focus:border-[#8da657] focus:ring-[#8da657]/20'
      : 'border-slate-300 focus:ring-indigo-500'

  const errorTextStyles = isBrand ? 'text-[#a24f37]' : 'text-red-600'

  return (
    <label className="block">
      <span className={labelStyles}>{label}</span>
      <input
        {...props}
        aria-invalid={Boolean(error)}
        className={`${inputStyles} ${borderStyles} ${inputClassName}`}
      />
      {error && (
        <span role="alert" className={`mt-1 block text-xs ${errorTextStyles}`}>
          {error}
        </span>
      )}
    </label>
  )
}