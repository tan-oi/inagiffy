import { UserInput } from "@/components/user-input";

export interface SheetData {
  title: string;
  resources: {
    title: string;
    url: string;
  }[];
}

export interface APINode {
  id: string;
  label: string;
  description: string;
  isLeaf: boolean;
  resources?: Array<{ title: string; url: string }>;
}

export interface APIEdge {
  source: string;
  target: string;
}

export interface APIResponse {
  nodes: APINode[];
  edges: APIEdge[];
}

export interface ReactFlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    title: string;
    description: string;
    hasChildren: boolean;
    isExpanded: boolean;
    resources?: Array<{ title: string; url: string }>;
    onShowResources: (data: SheetData) => void;
  };
}

export interface ReactFlowEdge {
  id: string;
  source: string;
  target: string;
  type: string;
}

export interface MapData {
  nodes: ReactFlowNode[];
  edges: ReactFlowEdge[];
  relatedTopics : string[]
}

export interface UserInputProps {
  isLoading: boolean;
  buttonText: string;
  placeholder: string;
  onSubmit: (data: { topic: string; level: string }) => void;
}


