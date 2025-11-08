"use client";

import { useState } from "react";
import { UserInput } from "./user-input";
import { Map } from "./map";
import { transformMapData } from "@/lib/map-transform";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { SheetData, MapData } from "@/lib/types";
import { toast } from "sonner";

export function HomeClient() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mapData, setMapData] = useState<MapData>();

  const [isSheetOpen, setSheetOpen] = useState(false);
  const [sheetData, setSheetData] = useState<SheetData>({
    title: "",
    resources: [
      {
        title: "",
        url: "",
      },
    ],
  });

  const handleShowResources = (data: SheetData) => {
    setSheetOpen(true);
    setSheetData(data);
    console.log("show resources", data);
  };

  const handleExpand = (id: string) => {
    console.log("expand node:", id);
  };

  const onSubmit = async (userInput: { topic: string; level: string }) => {
    setIsLoading(true);

    try {
      if (!userInput.topic?.trim()) {
        toast.error("Please enter a topic");
        return;
      }

      if (!userInput.level?.trim()) {
        toast.error("Please select an experience level");
        return;
      }

      const res = await fetch("/api/generate-map", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: userInput.topic.trim(),
          level: userInput.level.trim(),
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Failed to generate map: ${res.status}`
        );
      }

      const result = await res.json();

      if (!result.res) {
        throw new Error("Invalid response format from server");
      }

      const { nodes, edges } = transformMapData(
        result.res,
        handleShowResources
      );

      if (!nodes || nodes.length === 0) {
        throw new Error("No nodes generated. Please try again.");
      }

      console.log("Map generated successfully:", result);
      setMapData({ nodes, edges, relatedTopics: result.res.relatedTopics });

      toast.success("Learning map generated successfully!");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred";

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateNewMap = (topic: string) => {
    onSubmit({ topic, level: "beginner" });
  };
  return (
    <>
      <div className="w-full h-full">
        {!mapData ? (
          <div className="flex items-center justify-center h-full">
            <div className="w-full max-w-md">
              <UserInput
                isLoading={isLoading}
                buttonText="Generate Map"
                placeholder="Enter the topic"
                onSubmit={onSubmit}
              />
            </div>
          </div>
        ) : (
          <Map
            initialNodes={mapData.nodes}
            isLoading = {isLoading}
            initialEdges={mapData.edges}
            relatedTopics={mapData.relatedTopics}
            handleGenerateNewMap = {handleGenerateNewMap}
          />
        )}
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Resources</SheetTitle>

            <SheetDescription>
              This is your resources for the topic "{sheetData.title}"
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col justify-between mt-4 h-full">
            <div className="space-y-3">
              {sheetData.resources && sheetData.resources.length > 0 ? (
                sheetData.resources.map((item, index) => (
                  <a
                    key={`${item.url}-${index}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 rounded-xl border border-border/50 bg-background/60 p-4 transition-all hover:bg-zinc-300"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold text-foreground/80">
                      {item.title
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.url}
                      </p>
                    </div>
                  </a>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No resources available for this topic.
                </p>
              )}
            </div>

            <div className="px-1 mb-5 border-t border-border/50 pt-3">
              <p className="text-xs text-muted-foreground">
                Note: Certain links may no longer be accessible. These resources
                were AI-generated and not manually verified.
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
