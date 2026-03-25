"use client";

import { useParams, useRouter } from 'next/navigation';
import { universes } from '@/data/universes';
import { characters } from '@/data/characters';
import { events } from '@/data/events';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { TVAButton } from '@/components/ui/TVAButton';
import { GlitchText } from '@/components/ui/GlitchText';

export default function UniverseDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const universe = universes.find(u => u.id === id);

  if (!universe) {
    return <div className="text-tva-red font-mono p-8">UNIVERSE NOT FOUND</div>;
  }

  const nativeCharacters = characters.filter(c => c.universeId === universe.id);
  const universeEvents = events.filter(e => e.universeId === universe.id);

  return (
    <div className="flex flex-col gap-6 h-full max-w-6xl mx-auto w-full">
      <div className="flex items-center gap-4 shrink-0">
        <TVAButton variant="secondary" onClick={() => router.back()} className="px-3 py-1 text-xs">
          ← BACK
        </TVAButton>
        <div className="flex-1 border-b-2 border-tva-orange pb-2 flex justify-between items-end">
          <div>
            <span className="font-mono text-xs text-tva-text-dim tracking-widest">DESIGNATION: {universe.designation}</span>
            <h1 className="text-3xl md:text-4xl font-bold tracking-[0.1em] uppercase font-sans text-tva-amber mt-1">
              <GlitchText text={universe.name} intensity="low" />
            </h1>
          </div>
          <TVABadge status={universe.status} className="text-lg px-4 py-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <TVACard title="UNIVERSE OVERVIEW">
            <p className="font-mono text-sm leading-relaxed text-tva-text/90">
              {universe.description}
            </p>
          </TVACard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TVACard title="NATIVE ENTITIES">
              {nativeCharacters.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {nativeCharacters.map(char => (
                    <li 
                      key={char.id} 
                      className="font-mono text-sm text-tva-text hover:text-tva-amber cursor-pointer flex justify-between border-b border-tva-orange/10 pb-1"
                      onClick={() => router.push(`/characters/${char.id}`)}
                    >
                      <span>{char.name}</span>
                      <span className="text-tva-text-dim text-xs">{char.threatLevel}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="font-mono text-sm text-tva-text-dim">No notable entities recorded.</span>
              )}
            </TVACard>

            <TVACard title="RECORDED EVENTS">
              {universeEvents.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {universeEvents.map(event => (
                    <li 
                      key={event.id} 
                      className="font-mono text-sm text-tva-text hover:text-tva-amber cursor-pointer flex flex-col border-b border-tva-orange/10 pb-2"
                      onClick={() => router.push(`/events/${event.id}`)}
                    >
                      <span className="font-bold">{event.title}</span>
                      <span className="text-tva-text-dim text-[10px]">{event.date}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="font-mono text-sm text-tva-text-dim">No major nexus events recorded.</span>
              )}
            </TVACard>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <TVACard title="DIAGNOSTICS">
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Stability Index</span>
                  <span className="font-mono text-xs text-tva-amber">{universe.stability}%</span>
                </div>
                <div className="w-full h-2 bg-tva-dark border border-tva-orange/30">
                  <div 
                    className={`h-full ${universe.status === 'PRUNED' ? 'bg-tva-red' : 'bg-tva-green'}`} 
                    style={{ width: `${universe.stability}%` }} 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-tva-orange/20 pt-4">
                <div className="flex justify-between">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Divergence Point</span>
                  <span className="font-mono text-xs text-tva-text">{universe.branchPoint || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Coordinates</span>
                  <span className="font-mono text-xs text-tva-text">
                    X:{universe.coordinates.x.toFixed(0)} Y:{universe.coordinates.y.toFixed(0)}
                  </span>
                </div>
              </div>

              <TVAButton 
                className="w-full mt-4"
                onClick={() => router.push('/multiverse')}
              >
                VIEW ON MULTIVERSE MAP
              </TVAButton>
            </div>
          </TVACard>
        </div>
      </div>
    </div>
  );
}
