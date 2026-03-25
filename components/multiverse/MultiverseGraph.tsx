"use client";

import { useMemo, useCallback, useEffect } from 'react';
import { ReactFlow, Background, MiniMap, Node, Edge, useNodesState, useEdgesState, useReactFlow } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { universes } from '@/data/universes';
import { Universe } from '@/types';
import { useMultiverseStore } from '@/store/useMultiverseStore';
import { UniverseNode } from './UniverseNode';
import { UniverseEdge } from './UniverseEdge';
import { cn } from '@/utils/cn';

const nodeTypes = { universe: UniverseNode };
const edgeTypes = { timeline: UniverseEdge };

// Pre-calculated tree layout for Yggdrasil mode
const yggdrasilLayout: Record<string, { x: number; y: number }> = {
  "earth-616": { x: 0, y: 0 },
  "earth-199999": { x: -150, y: -150 },
  "earth-838": { x: 150, y: -150 },
  "earth-1610": { x: -300, y: -300 },
  "earth-96283": { x: 300, y: -300 },
  "earth-TRN734": { x: -100, y: -400 },
  "earth-65": { x: 100, y: -400 },
  "earth-2301": { x: -450, y: -200 },
  "earth-9997": { x: 450, y: -200 },
  "earth-PRUNED-001": { x: 0, y: -500 },
};

export function MultiverseGraph() {
  const { showPruned, setSelectedUniverse, viewMode } = useMultiverseStore();
  const { fitView } = useReactFlow();

  console.log("MultiverseGraph rendering, viewMode:", viewMode, "showPruned:", showPruned);

  const initialNodes: Node<any>[] = useMemo(() => {
    const nodes: Node<any>[] = universes
      .filter(u => showPruned || u.status !== 'PRUNED')
      .map(u => ({
        id: u.id,
        type: 'universe',
        position: viewMode === 'yggdrasil' ? (yggdrasilLayout[u.id] || u.coordinates) : u.coordinates,
        data: { ...u, viewMode },
      }));

    if (viewMode === 'yggdrasil') {
      // Add Loki root node
      nodes.push({
        id: 'loki-root',
        type: 'universe',
        position: { x: 0, y: 200 },
        data: {
          id: 'loki-root',
          designation: 'GOD OF STORIES',
          name: 'LOKI',
          status: 'SACRED',
          stability: 100,
          viewMode: 'yggdrasil-root'
        }
      });
    }

    console.log("Generated nodes:", nodes.length);
    return nodes;
  }, [showPruned, viewMode]);

  const initialEdges: Edge[] = useMemo(() => {
    const edges = universes
      .filter(u => u.branchPoint && (showPruned || u.status !== 'PRUNED'))
      .map(u => ({
        id: `e-${u.branchPoint}-${u.id}`,
        source: u.branchPoint!,
        target: u.id,
        type: 'timeline',
        animated: true,
        data: { viewMode },
      }));

    if (viewMode === 'yggdrasil') {
      // Connect Loki root to Earth-616
      edges.push({
        id: 'e-loki-root-earth-616',
        source: 'loki-root',
        target: 'earth-616',
        type: 'timeline',
        animated: true,
        data: { viewMode },
      });
    }

    return edges;
  }, [showPruned, viewMode]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes/edges when showPruned or viewMode changes
  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
    
    // Use requestAnimationFrame to ensure DOM is updated before fitting view
    const timer = setTimeout(() => {
      try {
        fitView({ duration: 800, padding: 0.2 });
      } catch (e) {
        console.error("Error fitting view:", e);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [initialNodes, initialEdges, setNodes, setEdges, fitView]);

  const onNodeClick = useCallback((_: any, node: Node) => {
    if (node.id !== 'loki-root') {
      setSelectedUniverse(node.id);
    }
  }, [setSelectedUniverse]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        colorMode="dark"
        onInit={(instance) => {
          setTimeout(() => {
            instance.fitView({ padding: 0.2, duration: 800 });
          }, 100);
        }}
        className={cn(
          "transition-colors duration-1000",
          viewMode === 'yggdrasil' ? "bg-black" : "bg-tva-dark"
        )}
        minZoom={0.1}
        maxZoom={2}
      >
        <Background 
          color={viewMode === 'yggdrasil' ? "rgba(0, 255, 0, 0.1)" : "var(--color-tva-muted)"} 
          gap={20} 
          size={2} 
        />
        <MiniMap 
          nodeColor={(node) => {
            if (viewMode === 'yggdrasil') return '#00ff00';
            if (node.data.status === 'PRUNED') return 'var(--color-tva-red)';
            if (node.data.status === 'SACRED') return 'var(--color-tva-green)';
            return 'var(--color-tva-orange)';
          }}
          maskColor="rgba(13, 9, 0, 0.8)"
          className="bg-tva-dark border border-tva-orange/30"
        />
      </ReactFlow>
    </div>
  );
}
