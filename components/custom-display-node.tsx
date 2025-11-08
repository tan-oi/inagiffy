//creating custom node for ReactFlow

"use client";

import { Handle, Position } from "@xyflow/react";
import { Button } from "./ui/button";
import { BookOpen, ExternalLink } from "lucide-react";

interface LearningNodeData {
  title: string;
  description: string;
  resources?: any[];
  onShowResources?: (data: { resources: any[]; title: string }) => void;
}

interface LearningNodeProps {
  data: LearningNodeData;
}

export function LearningNode({ data }: LearningNodeProps) {
  const handleResources = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (data.onShowResources && data.resources) {
      data.onShowResources({
        resources: data.resources,
        title: data.title,
      });
    }
  };

  return (
    <div className="">
      <Handle type="target" position={Position.Top} />

      <div
        className={`
        relative overflow-hidden rounded-xl shadow-lg 
  
        border-2 backdrop-blur-sm
        hover:shadow-xl hover:scale-105 
        transition-all duration-300 ease-out
        w-[220px]
      
      `}
      >
        <div className="bg-linear-to-r from-gray-900 to-gray-800 text-white p-4 relative">
          <div className="flex items-start gap-2">
            <BookOpen className="w-4 h-4 mt-0.5 shrink-0" />
            <h3 className="font-bold text-sm leading-tight">{data.title}</h3>
          </div>
        </div>

        <div className="p-4 bg-white/90 backdrop-blur-sm">
          <p className="text-xs text-gray-700 leading-relaxed">
            {data.description}
          </p>
        </div>

        {data.resources && data.resources.length > 0 && (
          <div className="p-3 pt-0 bg-white/90">
            <Button
              onClick={handleResources}
              variant="outline"
              size="sm"
              className="w-full group/btn hover:bg-blue-50 hover:border-blue-400 transition-all duration-200"
            >
              <span className="flex items-center justify-center gap-2 text-xs font-medium">
                View Resources ({data.resources.length})
                <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </span>
            </Button>
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
      </div>

      <Handle type="source" position={Position.Bottom} className="" />
    </div>
  );
}
