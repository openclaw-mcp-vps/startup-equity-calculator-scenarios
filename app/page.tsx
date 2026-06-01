export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">Startup Equity Calculator</span>
        <h1 className="text-4xl font-bold text-white leading-tight">
          Model equity dilution across<br />every funding round
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          See exactly how your ownership changes through Seed, Series A, B, and beyond — with custom valuations, option pools, and liquidation preferences.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Modeling — $9/mo
          </a>
          <a href="#pricing" className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base">
            See Pricing
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#8b949e] mt-2">
          <span>✓ Multiple round scenarios</span>
          <span>✓ Option pool modeling</span>
          <span>✓ Liquidation preferences</span>
          <span>✓ Save scenarios locally</span>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="flex flex-col gap-8 items-center">
        <h2 className="text-2xl font-bold text-white">Simple pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-2xl p-8 flex flex-col gap-6 bg-[#161b22]">
          <div className="flex flex-col gap-1">
            <span className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest">Pro</span>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-bold text-white">$9</span>
              <span className="text-[#8b949e] mb-1">/month</span>
            </div>
            <p className="text-[#8b949e] text-sm">Full access to all equity modeling tools and scenario saving.</p>
          </div>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Unlimited funding round scenarios",
              "Option pool dilution modeling",
              "Liquidation preference stacks",
              "Save & compare scenarios",
              "Export to CSV",
              "Cancel anytime"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors text-center text-base"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "What funding rounds can I model?",
              a: "You can model any number of rounds — Pre-Seed, Seed, Series A, B, C, and beyond — each with custom pre-money valuations, investment amounts, and option pool top-ups."
            },
            {
              q: "How are liquidation preferences handled?",
              a: "The calculator supports 1x non-participating, participating, and capped participating preferences per round, so you can see realistic exit payouts for each stakeholder."
            },
            {
              q: "Where is my data stored?",
              a: "All scenarios are saved in your browser's local storage — nothing is sent to a server. Your cap table data stays private on your device."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22] flex flex-col gap-2">
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs pt-4 border-t border-[#30363d]">
        © {new Date().getFullYear()} Startup Equity Calculator. All rights reserved.
      </footer>
    </main>
  );
}
