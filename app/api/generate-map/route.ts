import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import * as z from "zod";

//zod schema to parse the structured output returned by LLM
export const mapSchema = z.object({
  nodes: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
      description: z.string().min(1),
      isLeaf: z.boolean().default(false),
      resources: z
        .array(
          z.object({
            title: z.string().min(1),
            url: z.string().url(),
          })
        )
        .optional(),
    })
  ),
  edges: z.array(
    z.object({
      source: z.string().min(1),
      target: z.string().min(1),
    })
  ),
  relatedTopics: z.array(z.string()),
});

const ai = new GoogleGenAI({});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic, level } = body;

    //check to make sure there is a topic provided
    if (!topic || typeof topic !== "string") {
      return NextResponse.json(
        { error: "Topic is required and must be a string" },
        { status: 400 }
      );
    }

    //check to make sure there is a experience level provided
    if (!level || typeof level !== "string") {
      return NextResponse.json(
        { error: "Level is required and must be a string" },
        { status: 400 }
      );
    }

    // Generate content with AI
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are an expert learning roadmap designer. Generate a hierarchical knowledge map for the given topic.

    CRITICAL: Return ONLY valid JSON. No markdown, no explanation, no code blocks.
    
    Schema:
    {
      "nodes": [
        {
          "id": "string (lowercase, underscores, no spaces)",
          "label": "string (clear, concise title)",
          "description": "string (1-2 sentences explaining the concept)",
          "isLeaf": boolean (true if no children, false otherwise),
          "resources": [
            { "title": "string", "url": "string (valid URL)" }
          ]
        }
      ],
      "edges": [
        { "source": "string (parent node id)", "target": "string (child node id)" }
      ],
      "relatedTopics": ["string (related topic names)"]
    }
    
    Requirements:
    1. Start with ONE root node as the main topic introduction
    2. Create 4-6 main concept branches from the root
    3. Each main concept should have 2-4 detailed subtopics (leaf nodes)
    4. Total: aim for 10-15 nodes for comprehensive coverage
    5. Use descriptive, learning-focused labels (e.g., "Understanding X", "Mastering Y")
    6. Write descriptions that explain WHY the concept matters, not just what it is
    7. Mark ONLY leaf nodes (endpoints with no children) as "isLeaf": true
    8. Include 1-2 high-quality, beginner-friendly resources for EVERY leaf node
    9. Ensure edges create a valid tree/DAG structure (no cycles)
    10. Use consistent naming: category_subcategory format for IDs
    11. Include 2-3 related topics that learners might want to explore next
    
    Experience Level Customization:
    - **Beginner**: Focus on fundamentals, basic concepts, and foundational skills. Use simple language. Include more introductory resources. Start with "what is" and "why" explanations.
    - **Intermediate**: Assume basic knowledge exists. Focus on practical applications, common patterns, and real-world scenarios. Include intermediate-level resources and best practices.
    - **Advanced**: Focus on optimization, architecture, advanced patterns, edge cases, and performance. Include expert-level resources, research papers, and deep technical concepts.
    
    Related Topics Guidelines:
    - Suggest topics that naturally follow this learning path
    - Include complementary skills that work well together
    - Mention prerequisite topics if the current level isn't beginner
    - Add specialized areas within the same domain
    
    Example partial structure:
    {
      "nodes": [
        {
          "id": "topic_intro",
          "label": "Introduction to [Topic]",
          "description": "Overview and foundational concepts that set the stage for deeper learning.",
          "isLeaf": false
        },
        {
          "id": "fundamentals_basics",
          "label": "Core Fundamentals",
          "description": "Essential building blocks you need to master first before advancing.",
          "isLeaf": true,
          "resources": [
            { "title": "Beginner's Guide to [Topic]", "url": "https://example.com/guide" },
            { "title": "Interactive Tutorial", "url": "https://example.com/tutorial" }
          ]
        }
      ],
      "edges": [
        { "source": "topic_intro", "target": "fundamentals_basics" }
      ],
      "relatedTopics": ["Related Skill A", "Complementary Topic B", "Advanced Area C"]
    }
    
    Topic: ${topic}
    Experience Level: ${level}
    
    Adjust the depth, complexity, and resource difficulty based on the experience level.
    - Beginner: More hand-holding, simpler explanations, more steps
    - Intermediate: Balanced approach, practical focus
    - Advanced: Deeper technical details, fewer but more comprehensive nodes
    
    Generate the complete learning roadmap now. Return ONLY the JSON.`,
      config: {
        thinkingConfig: {
          thinkingBudget: 0,
        },
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(mapSchema),
      },
    });

    if (!response.text) {
      throw new Error("No response text received from AI model");
    }

    let parsedJson;
    try {
      parsedJson = JSON.parse(response.text);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      return NextResponse.json(
        { error: "Failed to parse AI response as JSON" },
        { status: 500 }
      );
    }

    //parsing llm returned output
    const map = mapSchema.parse(parsedJson);

    return NextResponse.json(
      { message: "ok", res: map },
      {
        status: 200,
      }
    );
  } catch (error) {
    //catching of error due to invalid format
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Invalid data format",
          details: error,
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      {
        error: "Failed to generate learning map",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
