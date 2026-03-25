"use client";

import { useParams, useRouter } from 'next/navigation';
import { characters } from '@/data/characters';
import { variants } from '@/data/variants';
import { events } from '@/data/events';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { TVAButton } from '@/components/ui/TVAButton';
import { VariantGrid } from '@/components/variants/VariantGrid';
import { VariantTimeline } from '@/components/variants/VariantTimeline';
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/utils/cn';

export default function CharacterDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const character = characters.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'VARIANTS' | 'EVENTS' | 'TIMELINE'>('OVERVIEW');

  if (!character) {
    return <div className="text-tva-red font-mono p-8">FILE NOT FOUND</div>;
  }

  const characterVariants = variants.filter(v => character.variants.includes(v.id));
  const characterEvents = events.filter(e => character.nexusEvents.includes(e.id));

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-5 overflow-hidden z-0">
        <span className="font-sans font-bold text-[15vw] text-tva-red -rotate-45 whitespace-nowrap select-none">
          {character.classification}
        </span>
      </div>

      <div className="flex items-center gap-4 z-10">
        <TVAButton variant="secondary" onClick={() => router.back()} className="px-3 py-1 text-xs">
          ← BACK
        </TVAButton>
        <div className="flex-1 border-b-2 border-tva-orange pb-2 flex justify-between items-end">
          <div>
            <span className="font-mono text-xs text-tva-text-dim tracking-widest">{character.tvaFileNumber}</span>
            <h1 className="text-4xl font-bold tracking-[0.1em] uppercase font-sans text-tva-amber mt-1">
              {character.name}
            </h1>
          </div>
          <TVABadge status={character.classification} className="text-lg px-4 py-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 z-10">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <TVACard className="p-0 overflow-hidden">
            <div className="relative w-full aspect-[2/3]">
              <Image src={character.imageUrl} alt={character.name} fill className="object-cover mix-blend-luminosity" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-tva-dark via-transparent to-transparent" />
            </div>
          </TVACard>

          <TVACard title="QUICK STATS">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between border-b border-tva-orange/20 pb-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Status</span>
                <TVABadge status={character.status} />
              </div>
              <div className="flex justify-between border-b border-tva-orange/20 pb-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Threat Level</span>
                <TVABadge status={character.threatLevel} />
              </div>
              <div className="flex justify-between border-b border-tva-orange/20 pb-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Universe</span>
                <span className="font-mono text-xs text-tva-text">{character.universeId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Power Level</span>
                <span className="font-mono text-xs text-tva-text">{character.powerLevel}/10</span>
              </div>
            </div>
          </TVACard>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="flex gap-2 border-b border-tva-orange/30">
            {['OVERVIEW', 'VARIANTS', 'EVENTS', 'TIMELINE'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "px-4 py-2 font-sans font-bold text-sm tracking-[0.15em] uppercase transition-colors",
                  activeTab === tab ? "text-tva-amber border-b-2 border-tva-amber" : "text-tva-text-dim hover:text-tva-text"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1">
            {activeTab === 'OVERVIEW' && (
              <div className="flex flex-col gap-6">
                <TVACard title="DESCRIPTION">
                  <p className="font-mono text-sm leading-relaxed text-tva-text/90">
                    {character.description}
                  </p>
                </TVACard>
                
                <div className="grid grid-cols-2 gap-6">
                  <TVACard title="ALIASES">
                    <ul className="list-disc pl-4 font-mono text-xs text-tva-text/80 flex flex-col gap-1">
                      {character.alias.map(a => <li key={a}>{a}</li>)}
                    </ul>
                  </TVACard>
                  <TVACard title="AFFILIATIONS">
                    <ul className="list-disc pl-4 font-mono text-xs text-tva-text/80 flex flex-col gap-1">
                      {character.affiliation.map(a => <li key={a}>{a}</li>)}
                    </ul>
                  </TVACard>
                </div>
              </div>
            )}

            {activeTab === 'VARIANTS' && (
              <div>
                <h3 className="font-sans font-bold text-lg text-tva-amber mb-4 uppercase">KNOWN VARIANTS ({characterVariants.length})</h3>
                {characterVariants.length > 0 ? (
                  <VariantGrid items={characterVariants} isVariant={true} />
                ) : (
                  <p className="font-mono text-sm text-tva-text-dim">No variants recorded for this entity.</p>
                )}
              </div>
            )}

            {activeTab === 'EVENTS' && (
              <div className="flex flex-col gap-4">
                <h3 className="font-sans font-bold text-lg text-tva-amber mb-2 uppercase">INVOLVED NEXUS EVENTS ({characterEvents.length})</h3>
                {characterEvents.length > 0 ? (
                  characterEvents.map(event => (
                    <TVACard key={event.id} className="p-4 cursor-pointer" onClick={() => router.push(`/events/${event.id}`)}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-mono text-xs text-tva-text-dim">{event.date}</span>
                        <TVABadge status={event.severity} />
                      </div>
                      <h4 className="font-sans font-bold text-md text-tva-amber">{event.title}</h4>
                      <p className="font-mono text-xs text-tva-text/70 mt-2">{event.description}</p>
                    </TVACard>
                  ))
                ) : (
                  <p className="font-mono text-sm text-tva-text-dim">No nexus events recorded for this entity.</p>
                )}
              </div>
            )}

            {activeTab === 'TIMELINE' && (
              <div>
                <h3 className="font-sans font-bold text-lg text-tva-amber mb-4 uppercase">VARIANT DIVERGENCE TIMELINE</h3>
                <VariantTimeline variants={characterVariants} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
