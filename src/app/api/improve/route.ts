// POST /api/improve — takes a rough prompt and returns an improved version
// Uses OpenAI if an API key is configured, otherwise returns mock data

import { NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/openai";
import { getMockResponse } from "@/lib/mock-response";
import { SYSTEM_PROMPT } from "@/lib/prompts";
import { ImproveResponse } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    // Validate input
    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Please provide a prompt to improve." },
        { status: 400 }
      );
    }

    if (prompt.length > 2000) {
      return NextResponse.json(
        { error: "Prompt must be 2000 characters or less." },
        { status: 400 }
      );
    }

    // Try OpenAI first, fall back to mock
    const client = getOpenAIClient();

    if (!client) {
      // No API key — return mock response with a small delay to simulate real usage
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const mockResult = getMockResponse(prompt);
      return NextResponse.json(mockResult);
    }

    // Call OpenAI
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No response received from AI. Please try again." },
        { status: 500 }
      );
    }

    // Parse and validate the response structure
    const parsed: ImproveResponse = JSON.parse(content);

    if (!parsed.improved || !parsed.explanation || !parsed.alternatives) {
      return NextResponse.json(
        { error: "Received an unexpected response format. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Error in /api/improve:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
