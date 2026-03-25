"use client";

import { BaseEdge, EdgeProps, getBezierPath } from '@xyflow/react';

export function UniverseEdge({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isYggdrasil = data?.viewMode === 'yggdrasil';

  if (isYggdrasil) {
    return (
      <>
        <BaseEdge 
          path={edgePath} 
          markerEnd={markerEnd} 
          style={{
            ...style,
            strokeWidth: 4,
            stroke: '#00ff00',
            opacity: 0.2,
            filter: 'blur(4px)',
          }} 
        />
        <BaseEdge 
          path={edgePath} 
          style={{
            ...style,
            strokeWidth: 2,
            stroke: '#00ff00',
            opacity: 0.8,
            strokeDasharray: '10 10',
            animation: 'dash-flow 2s linear infinite reverse',
          }} 
        />
      </>
    );
  }

  return (
    <>
      <BaseEdge 
        path={edgePath} 
        markerEnd={markerEnd} 
        style={{
          ...style,
          strokeWidth: 2,
          stroke: 'var(--color-tva-orange)',
          opacity: 0.3,
        }} 
      />
      <BaseEdge 
        path={edgePath} 
        style={{
          ...style,
          strokeWidth: 2,
          stroke: 'var(--color-tva-amber)',
          strokeDasharray: '5 5',
          animation: 'dash-flow 1s linear infinite',
        }} 
      />
    </>
  );
}
