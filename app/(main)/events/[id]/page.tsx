"use client";

import { useParams, useRouter } from 'next/navigation';
import { events } from '@/data/events';
import { characters } from '@/data/characters';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { TVAButton } from '@/components/ui/TVAButton';
import { GlitchText } from '@/components/ui/GlitchText';

export default function EventDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const event = events.find(e => e.id === id);

  if (!event) {
    return <div className="text-tva-red font-mono p-8">INCIDENT REPORT NOT FOUND</div>;
  }

  const involvedCharacters = characters.filter(c => event.characters.includes(c.id));

  return (
    <div className="flex flex-col gap-6 h-full max-w-5xl mx-auto w-full">
      <div className="flex items-center gap-4 shrink-0">
        <TVAButton variant="secondary" onClick={() => router.back()} className="px-3 py-1 text-xs">
          ← BACK
        </TVAButton>
        <div className="flex-1 border-b-2 border-tva-orange pb-2 flex justify-between items-end">
          <div>
            <span className="font-mono text-xs text-tva-text-dim tracking-widest">INCIDENT REPORT: {event.id}</span>
            <h1 className="text-3xl md:text-4xl font-bold tracking-[0.1em] uppercase font-sans text-tva-amber mt-1">
              <GlitchText text={event.title} intensity="low" />
            </h1>
          </div>
          <TVABadge status={event.severity} className="text-lg px-4 py-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex flex-col gap-6">
          <TVACard title="INCIDENT SUMMARY">
            <p className="font-mono text-sm leading-relaxed text-tva-text/90">
              {event.description}
            </p>
          </TVACard>

          <TVACard title="CONSEQUENCES">
            <p className="font-mono text-sm leading-relaxed text-tva-text/90">
              {event.consequence}
            </p>
          </TVACard>

          <TVACard title="INVOLVED ENTITIES">
            {involvedCharacters.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {involvedCharacters.map(char => (
                  <div 
                    key={char.id} 
                    className="flex items-center gap-3 p-2 border border-tva-orange/30 hover:border-tva-amber cursor-pointer transition-colors bg-tva-dark/50"
                    onClick={() => router.push(`/characters/${char.id}`)}
                  >
                    <div className="w-10 h-10 bg-tva-orange/20 rounded-full flex items-center justify-center font-mono text-xs text-tva-amber">
                      {char.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-tva-text uppercase">{char.name}</h4>
                      <span className="font-mono text-[10px] text-tva-text-dim">{char.tvaFileNumber}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <span className="font-mono text-sm text-tva-text-dim">No specific entities recorded.</span>
            )}
          </TVACard>
        </div>

        <div className="flex flex-col gap-6">
          <TVACard title="METADATA">
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Temporal Coordinates</span>
                <span className="font-mono text-sm text-tva-text">{event.date}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Universe Origin</span>
                <span className="font-mono text-sm text-tva-text cursor-pointer hover:text-tva-amber underline decoration-tva-orange/50" onClick={() => router.push(`/universes/${event.universeId}`)}>
                  {event.universeId}
                </span>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Event Type</span>
                <span className="font-mono text-sm text-tva-text">{event.type}</span>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Resolution Status</span>
                <span className="font-mono text-sm text-tva-text">
                  {event.severity === 'OMEGA' ? 'UNRESOLVED' : 'CONTAINED'}
                </span>
              </div>
            </div>
          </TVACard>
        </div>
      </div>
    </div>
  );
}
