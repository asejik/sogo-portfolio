import { WHATSAPP_URL } from '../../data/contact';

const steps = [
  'Free 15-minute chat about your idea',
  'Clear plan and price within 48 hours',
  'We build, you see progress, then we launch',
];

const HowToStart = () => {
  return (
    <section id="start" className="py-16 md:py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-ivory text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.05]">
          How to start
        </h2>

        <ol className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {steps.map((step, i) => (
            <li key={step} className="border-t border-line pt-6">
              <p className="text-gold-500 font-semibold">Step {i + 1}</p>
              <h3 className="mt-2 font-display text-ivory text-2xl font-medium leading-snug">{step}</h3>
            </li>
          ))}
        </ol>

        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-lg text-sanctum-300">Projects start from ₦200,000.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="px-7 py-4 bg-gold-500 hover:bg-gold-400 text-ink font-semibold rounded-full text-center transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowToStart;
