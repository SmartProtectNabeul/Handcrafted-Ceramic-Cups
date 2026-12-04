import { Award, Coffee, Layers, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Award,
    title: 'Crafted Ceramic Quality',
    description:
      'High-fired stoneware glazed for everyday durability, rich heat retention, and a smooth, comforting finish in your hands.',
  },
  {
    icon: Sparkles,
    title: 'Hand-Painted Character',
    description:
      'From playful botanicals and fruit motifs to heart-rimmed silhouettes, every cup carries distinct artistic warmth.',
  },
  {
    icon: Layers,
    title: 'Carefully Curated Sets',
    description:
      'Each model is thoughtfully selected as a coordinated cup and matching saucer, balanced in scale and proportion.',
  },
  {
    icon: Coffee,
    title: 'Elevated Daily Rituals',
    description:
      'Made to turn quiet morning espressos, café tables, and afternoon tea breaks into moments you look forward to.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__layout">
          <div className="about__intro">
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title">Designed for Warm Tables &amp; Unhurried Sips.</h2>
            <p className="about__lead">
              We believe the vessel shapes the ritual. Our collection brings together carefully
              selected ceramic cups and saucers that blend tactile craftsmanship, joyful design,
              and dependable everyday quality—whether at home or served across a modern café table.
            </p>
          </div>

          <div className="about__pillars">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
