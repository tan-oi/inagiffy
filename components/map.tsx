//ReactFlow base to render everything

import "@xyflow/react/dist/style.css";
import {
  ReactFlow,
  Background,
  Controls,
  NodeChange,
  EdgeChange,
  Node,
  Edge,
  applyEdgeChanges,
  applyNodeChanges,
  Panel,
} from "@xyflow/react";
import { useCallback, useState, useEffect } from "react";
import { LearningNode } from "./custom-display-node";
import { ReactFlowEdge, ReactFlowNode } from "@/lib/types";
import { Sparkles, ArrowRight, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

const nodeTypes = {
  learning: LearningNode,
};

export function Map({
  initialNodes,
  initialEdges,
  relatedTopics,
  handleGenerateNewMap,
  isLoading,
}: {
  initialNodes: ReactFlowNode[];
  initialEdges: ReactFlowEdge[];
  relatedTopics: string[];
  handleGenerateNewMap: (topic: string) => void;
  isLoading: boolean;
}) {
  const [nodes, setNodes] = useState<ReactFlowNode[]>(initialNodes);
  const [edges, setEdges] = useState<ReactFlowEdge[]>(initialEdges);
  const [showPaths, setShowPaths] = useState(false);

  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges]);

  const onNodesChange = useCallback(
    (changes: NodeChange<ReactFlowNode>[]) =>
      setNodes((ns) => applyNodeChanges(changes, ns)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange<ReactFlowEdge>[]) =>
      setEdges((es) => applyEdgeChanges(changes, es)),
    []
  );

  return (
    <div className="w-full h-full">
      {isLoading && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-linear-to-r from-blue-600 to-blue-500 rounded-full shadow-xl px-5 py-3 flex items-center gap-3">
            <Spinner className="text-white size-6" />
            <span className="text-sm font-semibold text-white">
              Generating your learning map...
            </span>
          </div>
        </div>
      )}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      >
        {relatedTopics && relatedTopics.length > 0 && (
          <Panel position="bottom-right">
            <div className="bg-white/95 backdrop-blur rounded-lg shadow-lg  p-2 my-2 mx-4 max-w-xs">
              <div className="flex items-center gap-2 justify-between">
                <div className="flex items-center gap-1">
                  <Sparkles className="size-4 text-blue-500" />
                  <h3 className="text-md font-bold">Recommended Next Paths</h3>
                </div>
                <Button
                  size={"icon-sm"}
                  variant={"ghost"}
                  className="cursor-pointer"
                  onClick={() => setShowPaths((p) => !p)}
                >
                  <Menu className="size-4" />
                </Button>
              </div>

              {showPaths && (
                <>
                  <div className="space-y-2 duration-300 mt-3 animate-out fade-in-10">
                    {relatedTopics.map((topic, index) => (
                      <Button
                        variant={"outline"}
                        key={index}
                        onClick={() => handleGenerateNewMap(topic)}
                        className="w-full flex items-center justify-between gap-2 p-3 rounded-lg border transition-all group text-left cursor-pointer"
                      >
                        <span className="text-sm font-medium">{topic}</span>
                        <ArrowRight className="w-4 h-4 text-gray-400  group-hover:translate-x-1 transition-all" />
                      </Button>
                    ))}
                  </div>

                  <p className="text-xs text-gray-500 mt-3 pt-3 border-t">
                    Click any topic to generate a new roadmap
                  </p>
                </>
              )}
            </div>
          </Panel>
        )}
        <Background bgColor="#fff" />
        <Controls />
      </ReactFlow>
    </div>
  );
}
