import React from 'react';
import { Link } from 'react-router-dom';
import { RouteHeroArt, RouteMark } from '../components/RouteMotif.jsx';

const FEATURES = [
  { icon: '🏢', title: 'Company Verification', desc: 'Admin-verified exporters build instant credibility with global buyers.' },
  { icon: '🗂️', title: 'Product Catalog', desc: 'Browse thousands of export-ready products with MOQ, pricing and HS codes.' },
  { icon: '📋', title: 'RFQ System', desc: 'Importers submit quotation requests; exporters respond with formal quotes.' },
  { icon: '🤖', title: 'AI Description Generator', desc: 'Generate professional export product descriptions in seconds.' },
  { icon: '💱', title: 'Currency Converter', desc: 'Live conversion across USD, EUR, INR, AED, GBP and CNY.' },
  { icon: '🚢', title: 'Shipping Estimator', desc: 'Estimate freight costs by destination country, weight, and shipping mode.' },
];

export default function LandingPage() {
  return (
    <div className="-mt-8 -mx-4 sm:-mx-6">

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 px-6 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
          <RouteHeroArt className="w-full max-w-2xl" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1">
            <RouteMark className="h-4 w-4" />
            <span className="text-xs font-semibold text-gold-400 tracking-wide uppercase">India's Global Trade Portal</span>
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-tight text-white sm:text-6xl">
            Connect. Trade.{' '}
            <span className="text-gold-400">Grow globally.</span>
          </h1>
          <p className="mt-5 text-lg text-white/60 max-w-xl mx-auto">
            A single platform for Indian exporters to showcase products and for global importers
            to source them — with built-in RFQs, messaging, and trade tools.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="btn-gold px-6 py-3 text-sm font-bold">
              Start exporting →
            </Link>
            <Link to="/products" className="btn-outline !border-white/20 !text-white px-6 py-3 text-sm hover:!bg-white/5">
              Browse products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-navy-900/8 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            ['500+', 'Verified Exporters'],
            ['8,000+', 'Products Listed'],
            ['60+', 'Export Countries'],
            ['₹ 220 Cr+', 'Trade Facilitated'],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <p className="font-display text-3xl font-extrabold text-navy-950">{n}</p>
              <p className="text-xs text-navy-700/50 mt-0.5">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-center text-3xl font-bold text-navy-950">
            Everything you need to trade globally
          </h2>
          <p className="mt-2 text-center text-sm text-navy-700/60">
            Built for Indian exporters and global importers.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-6 hover:shadow-md transition">
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="font-display font-semibold text-navy-950">{f.title}</h3>
                <p className="mt-1.5 text-sm text-navy-700/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role CTAs */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="card p-8 flex flex-col gap-4 border-gold-400/30 bg-navy-950 text-white">
            <span className="text-3xl">🚀</span>
            <h3 className="font-display text-xl font-bold">For Exporters</h3>
            <p className="text-white/60 text-sm">List your products, manage inquiries, track orders, and connect with importers worldwide.</p>
            <Link to="/register" className="btn-gold self-start">Register your company</Link>
          </div>
          <div className="card p-8 flex flex-col gap-4">
            <span className="text-3xl">🌍</span>
            <h3 className="font-display text-xl font-bold text-navy-950">For Importers</h3>
            <p className="text-navy-700/60 text-sm">Browse verified Indian exporters, send RFQs, compare quotes, and manage your sourcing pipeline.</p>
            <Link to="/register" className="btn-primary self-start">Start sourcing</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-900/8 px-6 py-6 text-center">
        <div className="flex justify-center items-center gap-2 mb-2">
          <RouteMark className="h-5 w-5" />
          <span className="font-display text-sm font-bold text-navy-950">Global Trade Hub</span>
        </div>
        <p className="text-xs text-navy-700/40">© {new Date().getFullYear()} Global Trade Hub. Built for internship showcase.</p>
      </footer>
    </div>
  );
}
