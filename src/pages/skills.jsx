import React from 'react';
import ImageSkill from '../components/skills/img';
import ScrollReveal from '../functions/ScrollReveal.jsx';
import skills from "../data/skills.json";

function Skill() {
    return (
      <>
        <ScrollReveal>
          <section className="mb-[15%] mt-[10%] max-w-[85vw] w-full grid gap-[5%] font-bold text-[var(--bh)]">
            {Object.entries(skills).map(([area, categories]) => (
              <article key={area} className="grid gap-6">
                <h2 className="text-2xl">{area}</h2>

                {Object.entries(categories).map(([categoryName, items]) => (
                  <div key={categoryName} className="grid gap-3">
                    <h3 className="text-lg opacity-80">{categoryName}</h3>

                    <ul className="flex flex-wrap gap-4">
                      {items.map((item) => {
                        const [title, rawPath] = Object.entries(item)[0];
                        const src = rawPath.replace(/^public\//, "/");

                        return (
                          <li key={title} className="flex flex-col items-center gap-2">
                            <ImageSkill src={src} alt={title} />
                            <span>{title}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </section>
        </ScrollReveal>
      </>
    );
}

export default Skill;