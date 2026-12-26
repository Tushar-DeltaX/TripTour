const STATS = [
  { value: '42+', label: 'Handcrafted itineraries' },
  { value: '18', label: 'Quiet regions & countries' },
  { value: '12', label: 'Guests max per departure' },
  { value: '100%', label: 'Carbon-balanced travel' },
]

const PILLARS = [
  {
    color: '#91a246',
    title: 'Slow by design',
    body: 'We favor longer stays, scenic rail links, and gentle morning starts so every valley has space to unfold at its own calm rhythm.',
  },
  {
    color: '#f4b8a4',
    title: 'Rooted locally',
    body: 'Every table, trail, and wooden guesthouse is chosen through personal friendships with local hosts, growers, and mountain guides.',
  },
  {
    color: '#eab848',
    title: 'Unhurried comfort',
    body: 'Luggage moves silently ahead of you while small-group logistics disappear behind the scenes, leaving only light, flavor, and stillness.',
  },
]

export function PhilosophySection() {
  return (
    <section id="philosophy" className="relative bg-white py-24 md:py-36">
      <div className="mx-auto max-w-[1220px] px-6 md:px-12">
        {/* Centered Editorial Manifesto */}
        <div className="mx-auto max-w-[820px] text-center">
          <p className="mb-5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
            The TripTour Philosophy
          </p>
          <h2 className="font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.04] tracking-[-0.024em] text-[#141413]">
            We travel to{' '}
            <span className="text-[#7c7974]">linger longer,</span>{' '}
            not to rush past.
          </h2>
          <p className="mx-auto mt-7 max-w-[540px] text-[15.5px] leading-[1.7] text-[#6d6a65]">
            Born from a quiet dislike of crowded checklists, TripTour composes
            small-group and private escapes for travelers who care as deeply
            about morning light and good conversation as the map itself.
          </p>
        </div>

        {/* Hairline Editorial Figures */}
        <div className="mt-20 grid grid-cols-2 gap-y-10 border-y border-[#eae6e1] py-12 md:grid-cols-4 md:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none tracking-[-0.025em] text-[#141413]">
                {stat.value}
              </div>
              <p className="mt-2.5 text-[13px] text-[#787570]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 3 Quiet Craft Pillars */}
        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-14">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col">
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: pillar.color }}
                />
                <h3 className="font-serif text-[28px] leading-tight text-[#141413]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-[14.5px] leading-[1.72] text-[#6d6a65]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
