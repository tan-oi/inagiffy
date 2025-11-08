//contains core logic to transform LLM returned data to something which ReactFlow accepts

import {
  SheetData,
  APIEdge,
  APINode,
  APIResponse,
  ReactFlowEdge,
  ReactFlowNode,
} from "@/lib/types";

function calculateHierarchicalLayout(
  nodes: APINode[],
  edges: APIEdge[]
): Map<string, { x: number; y: number }> {
  const positions = new Map<string, { x: number; y: number }>();

  const children = new Map<string, string[]>();
  const parents = new Map<string, string>();

  edges.forEach((edge) => {
    if (!children.has(edge.source)) {
      children.set(edge.source, []);
    }
    children.get(edge.source)!.push(edge.target);
    parents.set(edge.target, edge.source);
  });

  const roots = nodes.filter((node) => !parents.has(node.id));

  const HORIZONTAL_SPACING = 350;
  const VERTICAL_SPACING = 200;

  const levelWidth = new Map<number, number>();

  //recursion to generate the positions for the tree format
  function layoutNode(nodeId: string, level: number): number {
    const nodeChildren = children.get(nodeId) || [];

    if (nodeChildren.length === 0) {
      const x = levelWidth.get(level) || 0;
      levelWidth.set(level, x + HORIZONTAL_SPACING);
      positions.set(nodeId, { x, y: level * VERTICAL_SPACING });
      return x;
    }

    const childPositions = nodeChildren.map((childId) =>
      layoutNode(childId, level + 1)
    );

    const minChildX = Math.min(...childPositions);
    const maxChildX = Math.max(...childPositions);
    const centerX = (minChildX + maxChildX) / 2;

    positions.set(nodeId, { x: centerX, y: level * VERTICAL_SPACING });
    return centerX;
  }

  roots.forEach((root) => {
    layoutNode(root.id, 0);
  });

  return positions;
}

export function transformMapData(
  apiData: APIResponse,
  onShowResources: (data: SheetData) => void
): { nodes: ReactFlowNode[]; edges: ReactFlowEdge[] } {
  //passing raw nodes and edges data to get their connections as well as position
  const positions = calculateHierarchicalLayout(apiData.nodes, apiData.edges);

  const nodes: ReactFlowNode[] = apiData.nodes.map((node) => {
    const position = positions.get(node.id) || { x: 0, y: 0 };

    return {
      id: node.id,
      type: "learning", //custom node name
      position,
      data: {
        title: node.label,
        description: node.description,
        hasChildren: !node.isLeaf,
        isExpanded: false,
        resources: node.resources,
        onShowResources,
      },
    };
  });

  const edges: ReactFlowEdge[] = apiData.edges.map((edge) => ({
    id: `${edge.source}-${edge.target}`,
    source: edge.source,
    target: edge.target,
    type: "smoothstep",
  }));

  return { nodes, edges };
}
