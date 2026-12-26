interface PageHeaderProps {
  eyebrow: string
  titleStart: string
  titleMuted: string
  titleEnd?: string
  description: string
}

export function PageHeader({
  eyebrow,
  titleStart,
  titleMuted,
  titleEnd,
  description,
}: PageHeaderProps) {
  return (
    <section
      className="relative overflow-hidden border-b border-[#eae6e1] pt-36 pb-20 md:pt-44 md:pb-24"
      style={{
        background:
          'radial-gradient(75% 85% at 18% 100%, rgba(255, 210, 150, 0.22) 0%, rgba(249, 178, 155, 0.14) 36%, rgba(255, 255, 255, 0) 70%), radial-gradient(70% 80% at 84% 100%, rgba(234, 184, 190, 0.2) 0%, rgba(255, 255, 255, 0) 68%), #ffffff',
      }}
    >
      <div className="mx-auto max-w-[920px] px-6 text-center md:px-12">
        <p className="animate-fade-up mb-5 text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#9c9891]">
          {eyebrow}
        </p>
        <h1 className="animate-fade-up font-serif text-[clamp(3rem,6.8vw,5.6rem)] leading-[0.99] tracking-[-0.028em] text-[#141413]">
          {titleStart}{' '}
          <span className="text-[#7c7974]">{titleMuted}</span>
          {titleEnd ? ` ${titleEnd}` : ''}
        </h1>
        <p className="animate-fade-up-delay-1 mx-auto mt-6 max-w-[520px] text-[15.5px] leading-[1.68] text-[#6d6a65]">
          {description}
        </p>
      </div>
    </section>
  )
}
