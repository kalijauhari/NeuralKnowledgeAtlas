import React, { useCallback, useEffect, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ConnectionMode,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { KnowledgeGraph as KnowledgeGraphType, TechNode } from '../data/knowledgeGraphs';
import { useStore } from '../store/useStore';

interface KnowledgeGraphProps {
  graph: KnowledgeGraphType;
}

const nodeColors: Record<TechNode['category'], string> = {
  prerequisite: '#0ea5e9',
  core: '#a855f7',
  related: '#06b6d4',
  advanced: '#ec4899',
  alternative: '#64748b',
};

const difficultyColors: Record<TechNode['difficulty'], string> = {
  beginner: '#10b981',
  intermediate: '#f59e0b',
  advanced: '#ef4444',
  expert: '#8b5cf6',
};

export const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ graph }) => {
  const { setSelectedNode, userProgress } = useStore();

  // Build a fast lookup map to avoid repeated .find() calls
  const nodeMap = useMemo<Map<string, TechNode>>(
    () => new Map(graph.nodes.map((n) => [n.id, n])),
    [graph.nodes]
  );

  // Separate core nodes and non-core nodes so each group is positioned correctly
  const { coreNodes, otherNodes } = useMemo(() => {
    const core: TechNode[] = [];
    const other: TechNode[] = [];
    for (const node of graph.nodes) {
      if (node.category === 'core') core.push(node);
      else other.push(node);
    }
    return { coreNodes: core, otherNodes: other };
  }, [graph.nodes]);

  const buildNodesAndEdges = useCallback((): {
    nodes: Node[];
    edges: Edge[];
  } => {
    const centerX = 400;
    const centerY = 300;
    const radius = 250;

    // Space core nodes evenly along a small inner ring (or at center if only one)
    const corePositions = coreNodes.map((_, i) => {
      if (coreNodes.length === 1) return { x: centerX, y: centerY };
      const angle = (i / coreNodes.length) * 2 * Math.PI;
      return {
        x: centerX + Math.cos(angle) * (radius * 0.35),
        y: centerY + Math.sin(angle) * (radius * 0.35),
      };
    });

    const nodes: Node[] = [
      ...coreNodes.map((node, i) => {
        const isCompleted = userProgress.completedTopics.has(node.id);
        const isInProgress = userProgress.inProgressTopics.has(node.id);

        return {
          id: node.id,
          type: 'default',
          position: corePositions[i],
          data: { label: node.label },
          style: {
            background: isCompleted
              ? '#10b981'
              : isInProgress
              ? '#f59e0b'
              : nodeColors[node.category],
            color: '#ffffff',
            border: `2px solid ${difficultyColors[node.difficulty]}`,
            borderRadius: '12px',
            padding: '12px 20px',
            fontSize: '16px',
            fontWeight: 'bold',
            boxShadow: '0 0 30px rgba(168, 85, 247, 0.6)',
          },
        } satisfies Node;
      }),

      ...otherNodes.map((node, i) => {
        const angle = (i / otherNodes.length) * 2 * Math.PI;
        const isCompleted = userProgress.completedTopics.has(node.id);
        const isInProgress = userProgress.inProgressTopics.has(node.id);

        return {
          id: node.id,
          type: 'default',
          position: {
            x: centerX + Math.cos(angle) * radius,
            y: centerY + Math.sin(angle) * radius,
          },
          data: { label: node.label },
          style: {
            background: isCompleted
              ? '#10b981'
              : isInProgress
              ? '#f59e0b'
              : nodeColors[node.category],
            color: '#ffffff',
            border: `2px solid ${difficultyColors[node.difficulty]}`,
            borderRadius: '12px',
            padding: '12px 20px',
            fontSize: '14px',
            fontWeight: 'normal',
            boxShadow: '0 0 15px rgba(14, 165, 233, 0.3)',
          },
        } satisfies Node;
      }),
    ];

    const edges: Edge[] = graph.edges.map((edge) => {
      const strokeColor =
        edge.type === 'prerequisite'
          ? '#0ea5e9'
          : edge.type === 'advanced'
          ? '#ec4899'
          : '#06b6d4';

      return {
        id: `${edge.from}-${edge.to}`,
        source: edge.from,
        target: edge.to,
        type: 'smoothstep',
        animated: edge.type === 'prerequisite',
        style: { stroke: strokeColor, strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: strokeColor },
      } satisfies Edge;
    });

    return { nodes, edges };
  }, [coreNodes, otherNodes, graph.edges, userProgress]);

  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => buildNodesAndEdges(),
    [buildNodesAndEdges]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Keep React Flow in sync when graph data or progress changes
  useEffect(() => {
    const { nodes: updatedNodes, edges: updatedEdges } = buildNodesAndEdges();
    setNodes(updatedNodes);
    setEdges(updatedEdges);
  }, [buildNodesAndEdges, setNodes, setEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const techNode = nodeMap.get(node.id);
      if (techNode) setSelectedNode(techNode);
    },
    [nodeMap, setSelectedNode]
  );

  const miniMapNodeColor = useCallback(
    (node: Node) => nodeColors[nodeMap.get(node.id)?.category ?? 'alternative'],
    [nodeMap]
  );

  return (
    <div className="w-full h-full bg-dark-900 rounded-xl overflow-hidden border border-white/10">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        connectionMode={ConnectionMode.Loose}
        fitView
        attributionPosition="bottom-left"
        className="bg-dark-900"
      >
        <Background color="#1a1f3a" gap={16} />
        <Controls className="bg-dark-800 border border-white/10 rounded-lg" />
        <MiniMap
          className="bg-dark-800 border border-white/10 rounded-lg"
          nodeColor={miniMapNodeColor}
        />
      </ReactFlow>
    </div>
  );
};