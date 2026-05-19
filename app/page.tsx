export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Team Leads &amp; HR Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Zoom Fatigue Before It<br />
          <span className="text-[#58a6ff]">Kills Your Team&apos;s Productivity</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          MeetingIQ connects to Google Calendar &amp; Outlook, analyzes your meeting load, and delivers clear fatigue reports with actionable optimizations — so your team can do their best work.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Analyzing — $11/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card required to explore.</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">4.2h</p>
            <p className="text-xs text-[#8b949e] mt-1">Avg. daily meeting time saved</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">87%</p>
            <p className="text-xs text-[#8b949e] mt-1">Teams report less burnout</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">2 min</p>
            <p className="text-xs text-[#8b949e] mt-1">Setup time to first report</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$11</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Google Calendar &amp; Outlook sync</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Weekly fatigue &amp; productivity reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Meeting pattern analysis &amp; alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Optimization recommendations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Up to 25 team members</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-5">
            <p className="font-semibold text-white mb-2">Which calendars are supported?</p>
            <p className="text-sm text-[#8b949e]">MeetingIQ integrates with Google Calendar and Microsoft Outlook via OAuth. Setup takes under 2 minutes and requires no IT involvement.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-5">
            <p className="font-semibold text-white mb-2">How is fatigue score calculated?</p>
            <p className="text-sm text-[#8b949e]">We analyze meeting duration, back-to-back frequency, time-of-day distribution, and focus-block availability to produce a weekly fatigue index for each team member.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-5">
            <p className="font-semibold text-white mb-2">Can I cancel anytime?</p>
            <p className="text-sm text-[#8b949e]">Yes. Cancel with one click from your billing dashboard. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} MeetingIQ. All rights reserved.
      </footer>
    </main>
  );
}
