"use client";

import { MarvelCharacter, Variant } from '@/types';
import { TVACard } from '../ui/TVACard';
import { TVABadge } from '../ui/TVABadge';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface VariantProfileProps {
  data: MarvelCharacter | Variant;
  isVariant?: boolean;
}

export function VariantProfile({ data, isVariant = false }: VariantProfileProps) {
  const router = useRouter();
  
  const name = isVariant ? (data as Variant).variantDesignation : (data as MarvelCharacter).name;
  const imageUrl = isVariant ? `https://placehold.co/400x600/0D0900/C8860A?text=${name.replace(/ /g, '+')}` : (data as MarvelCharacter).imageUrl;

  return (
    <div className="group perspective-[1000px] cursor-pointer" onClick={() => !isVariant && router.push(`/characters/${data.id}`)}>
      <div className="relative w-full h-[400px] transition-transform duration-500 preserve-3d group-hover:rotate-y-180">
        
        {/* Front */}
        <TVACard className="absolute inset-0 backface-hidden p-0 overflow-hidden">
          <div className="relative w-full h-48 border-b border-tva-orange">
            <Image src={imageUrl} alt={name} fill className="object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-tva-dark to-transparent" />
            <div className="absolute bottom-2 left-2">
              <TVABadge status={data.status} />
            </div>
            <div className="absolute top-2 right-2">
              <TVABadge status={data.threatLevel} className="bg-tva-dark/80" />
            </div>
          </div>
          <div className="p-4 flex flex-col gap-2">
            <span className="font-mono text-[10px] text-tva-text-dim">{data.tvaFileNumber}</span>
            <h3 className="font-sans font-bold text-lg text-tva-amber uppercase leading-tight">{name}</h3>
            <p className="font-mono text-xs text-tva-text/70 line-clamp-3">{data.description}</p>
          </div>
        </TVACard>

        {/* Back */}
        <TVACard className="absolute inset-0 backface-hidden rotate-y-180 p-4 flex flex-col gap-4">
          <div className="border-b border-tva-orange/30 pb-2">
            <h3 className="font-sans font-bold text-sm text-tva-amber uppercase">QUICK STATS</h3>
          </div>
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Universe</span>
              <span className="font-mono text-xs text-tva-text">{data.universeId}</span>
            </div>
            {!isVariant && (
              <div className="flex justify-between">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Power Level</span>
                <span className="font-mono text-xs text-tva-text">{(data as MarvelCharacter).powerLevel}/10</span>
              </div>
            )}
            {isVariant && (
              <div className="flex flex-col gap-1 mt-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Traits</span>
                <ul className="list-disc pl-4 font-mono text-xs text-tva-text/80">
                  {(data as Variant).traits.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              </div>
            )}
          </div>
          
          <div className="mt-auto flex justify-center">
            <span className="font-mono text-[10px] text-tva-orange animate-pulse">CLICK TO INVESTIGATE</span>
          </div>
        </TVACard>
      </div>
    </div>
  );
}
