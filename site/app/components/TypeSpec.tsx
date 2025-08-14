export default function TypeSpec({
  name,
  className,
  sample = "The quick brown fox jumps over the lazy dog",
  notes
}: {
  name: string
  className: string
  sample?: string
  notes?: string
}) {
  return (
    <div className="box-border flex flex-col items-start p-6 gap-6  h-64 border border-[#79747E] rounded-2xl flex-none order-2 flex-grow-0 mb-4">
      <div className="text-sm text-neutral-600 mb-1">{name}</div>
      <div className={className}>{sample}</div>
      {notes ? <div className="mt-2 text-sm text-neutral-600">{notes}</div> : null}
    </div>
  )
}
