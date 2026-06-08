interface SectionLabelProps {
  index: string
  title: string
}

export function SectionLabel({ index, title }: SectionLabelProps) {
  return (
    <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-t2">
      <span className="text-signal">{index}</span>
      <span className="h-px w-10 bg-s3" />
      <span>{title}</span>
    </div>
  )
}
