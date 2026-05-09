import SectionHeader from '../components/ui/SectionHeader';

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader title="About LuxMall" subtitle="A premium ecommerce platform crafted with luxury design, performance and conversion-first experiences." badge="About" />
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xs">
          <p className="text-base leading-8 text-slate-300">
            LuxMall is a modern storefront template created for premium D2C brands that value beautiful design, fast user experiences, and polished ecommerce workflows.
          </p>
          <div className="mt-8 space-y-4 text-slate-400">
            <p>We build intuitive product journeys, rich product pages, and conversion-ready checkout patterns with curated motion and premium UI details.</p>
            <p>From hero banners to dashboards, every section is designed for responsiveness and high-end digital retail.</p>
          </div>
        </div>
        <div className="space-y-4">
          {['Luxury product curation', 'Mobile-first design', 'Backend-ready architecture', 'AI recommendation flow'].map((item) => (
            <div key={item} className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 text-slate-300">
              <p className="text-base font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
