"use client";

import { motion } from "framer-motion";
import { Database, Lock, Wallet, Globe2, UploadCloud, ShieldCheck, ArrowRight, Sparkles, Network, FileStack } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-emerald-600 grid place-items-center shadow-sm">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="font-semibold text-lg tracking-tight">ClimeChain</div>
            <span className="ml-2 text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">.io</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#problem" className="hover:text-emerald-700">Problem</a>
            <a href="#how" className="hover:text-emerald-700">How it works</a>
            <a href="#contributors" className="hover:text-emerald-700">Contributors</a>
            <a href="#buyers" className="hover:text-emerald-700">Buyers</a>
            <a href="#faq" className="hover:text-emerald-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="https://climeproof.ai" target="_blank" rel="noreferrer" className="hidden md:inline-block text-slate-600 hover:text-slate-900 text-sm">ClimeProof →</a>
            <a href="https://app.climechain.io" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-4 py-2 text-sm shadow-sm hover:bg-emerald-700">
              Launch App <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 pt-16 pb-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
              A decentralized marketplace for climate adaptation data
            </motion.h1>
            <p className="mt-5 text-slate-600 text-lg">
              ClimeChain connects communities, researchers, and sensors to insurers and risk managers—
              rewarding contributors when their datasets power real decisions.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="https://app.climechain.io" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white px-5 py-3 text-base shadow-sm hover:bg-emerald-700">
                Go to Marketplace <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#subscribe" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-3 text-base shadow-sm hover:bg-black/90">
                Become a Contributor
              </a>
            </div>
            <div className="mt-4 text-sm text-slate-500">
              Built by the ClimeProof team • Wallet optional for early pilots • IPFS-backed
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-slate-200 shadow-sm p-5 bg-white">
              <div className="grid grid-cols-3 gap-4">
                {[
                  {Icon: Database, label: 'Local data vaults'},
                  {Icon: UploadCloud, label: 'IPFS pinning'},
                  {Icon: Wallet, label: 'Wallet connect'},
                  {Icon: ShieldCheck, label: 'Licenses & terms'},
                  {Icon: Network, label: 'Royalties split'},
                  {Icon: Globe2, label: 'Global discoverability'},
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-4 text-center">
                    <item.Icon className="mx-auto h-5 w-5 text-slate-700" />
                    <div className="mt-2 text-xs text-slate-700">{item.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center text-xs text-slate-500">Preview of the ClimeChain capability stack</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Climate risk needs hyperlocal, trustworthy data</h2>
          <p className="mt-4 text-slate-600 max-w-3xl">
            Flood lines, heat islands, drainage blockages, rooftop conditions, backup power readiness—these hyperlocal signals rarely make it into underwriting or risk assessments. ClimeChain turns community-sourced observations and sensor data into verifiable, licensable datasets for decision-grade use.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {Icon: FileStack, title: 'Fragmented supply', text: 'Useful data locked in spreadsheets, PDFs, or phones; no standard licensing.'},
              {Icon: ShieldCheck, title: 'Low trust', text: 'Buyers doubt provenance/quality; contributors fear misuse or extraction.'},
              {Icon: Wallet, title: 'No incentives', text: 'Contributors don’t get paid when their data is reused downstream.'},
            ].map((c, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                <c.Icon className="h-6 w-6 text-emerald-700" />
                <div className="mt-3 font-semibold">{c.title}</div>
                <p className="mt-2 text-sm text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-slate-100 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">How ClimeChain works</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Contribute or index data',
                text: 'Communities, NGOs, labs, and sensors upload or reference datasets. IPFS pinning + metadata templates ensure traceability.'
              },
              {
                step: '2',
                title: 'Set license & royalties',
                text: 'Choose standard licenses; define revenue shares for team members and community funds. Smart contracts escrow and split.'
              },
              {
                step: '3',
                title: 'Buy, verify, reuse',
                text: 'Insurers and risk teams discover, license, and verify provenance. Every reuse triggers automatic payouts to contributors.'
              },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-emerald-100 text-emerald-800 grid place-items-center font-semibold">{s.step}</div>
                  <div className="font-semibold">{s.title}</div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contributors */}
      <section id="contributors" className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight">For data contributors</h3>
              <ul className="mt-4 space-y-3 text-slate-700">
                <li>• Upload geotagged observations, scans, imagery, or processed features</li>
                <li>• Use templates for flood, heat, wind, wildfire, infrastructure readiness</li>
                <li>• Set licenses, attribution, embargo, and royalties in a click</li>
                <li>• Get paid when your data is used by insurers, cities, or researchers</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href="#subscribe" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-3 text-base shadow-sm hover:bg-black/90">Join the Contributor Waitlist</a>
                <a href="/deck.pdf" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 text-slate-900 px-5 py-3 text-base hover:bg-slate-50">Download One-Pager</a>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-6 shadow-sm">
              <div className="font-semibold text-slate-900">Starter dataset ideas</div>
              <ul className="mt-3 text-sm text-slate-700 space-y-2">
                <li>• Community flood-path mapping & drainage maintenance logs</li>
                <li>• Rooftop + facade condition scoring (windstorm vulnerability)</li>
                <li>• Backup power readiness & fuel logistics at SMEs</li>
                <li>• Heat refuge locations & hours; tree canopy micro-indices</li>
                <li>• Coastal overtopping observations; dune/berm breakpoints</li>
                <li>• Critical road/bridge pinch points during storms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Buyers */}
      <section id="buyers" className="border-t border-slate-100 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight">For data buyers</h3>
              <ul className="mt-4 space-y-3 text-slate-700">
                <li>• Decision-grade, provenance-tracked adaptation datasets</li>
                <li>• Standardized schemas; quality signals & uncertainty flags</li>
                <li>• Clear usage rights & automated downstream royalties</li>
                <li>• Integrations with ClimeProof & common risk pipelines</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href="mailto:team@climechain.io" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 text-white px-5 py-3 text-base shadow-sm hover:bg-emerald-700">Request Pilot Access</a>
                <a href="#faq" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 text-slate-900 px-5 py-3 text-base hover:bg-slate-50">View FAQs</a>
              </div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="font-semibold text-slate-900">Early pilot verticals</div>
              <ul className="mt-3 text-sm text-slate-700 space-y-2">
                <li>• Commercial property insurance (flood, wind, wildfire)</li>
                <li>• Municipal adaptation planning</li>
                <li>• Infrastructure operators & utilities</li>
                <li>• Climate research networks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section id="subscribe" className="border-t border-slate-100">
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h3 className="text-2xl font-semibold tracking-tight">Get launch updates & contributor invites</h3>
          <p className="mt-3 text-slate-600">We’ll email you when uploads open and pilots expand. No spam.</p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 justify-center" onSubmit={(e) => { e.preventDefault(); alert('Thanks! Hook this form to your ESP (Mailchimp, Buttondown, ConvertKit) in /app/actions later.'); }}>
            <input type="email" required placeholder="you@example.com" className="w-full sm:w-96 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-300" />
            <button type="submit" className="rounded-xl bg-emerald-600 text-white px-5 py-3 hover:bg-emerald-700">Notify me</button>
          </form>
          <div className="mt-3 text-xs text-slate-500">By subscribing, you agree to our <a href="#" className="underline">Privacy Policy</a>.</div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-100 bg-slate-50/60">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h3 className="text-2xl font-semibold tracking-tight">Frequently asked questions</h3>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              {q: 'Is this a token project?', a: 'Royalties and payouts can be handled in fiat or crypto in early pilots. Any token component will be clearly disclosed and optional for users.'},
              {q: 'Do I need a wallet to start?', a: 'No. Early contributors can onboard with email; wallets become useful when receiving on-chain royalties.'},
              {q: 'Where does the data live?', a: 'Files are pinned to IPFS via services like Pinata or Infura; metadata includes provenance and licensing.'},
              {q: 'How is quality ensured?', a: 'Templates, schema validation, reputation signals, and buyer feedback help score datasets for decision-grade use.'},
              {q: 'Who operates ClimeChain?', a: 'ClimeChain is built by the ClimeProof team. Learn more at climeproof.ai.'},
              {q: 'Can my organization run a private market?', a: 'Yes, enterprise and regional partitioning are on the roadmap. Contact us for pilots.'},
            ].map((f, i) => (
              <div key={i} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="font-semibold">{f.q}</div>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="font-semibold">ClimeChain.io</div>
              <div className="text-sm text-slate-500 mt-1">© {new Date().getFullYear()} ClimeChain • A ClimeProof initiative</div>
            </div>
            <div className="text-sm text-slate-600">
              Contact: <a className="underline" href="mailto:team@climechain.io">team@climechain.io</a> • <a className="underline" href="https://climeproof.ai" target="_blank" rel="noreferrer">climeproof.ai</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
