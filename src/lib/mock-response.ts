// Mock response data — used when no OpenAI API key is configured
// This lets the app work out of the box for demos and development

import { ImproveResponse } from "@/types";

const mockResponses: ImproveResponse[] = [
  {
    improved:
      "You are a senior technical writer. Rewrite the following text to be clear, concise, and well-structured. Use short paragraphs, active voice, and plain language. Format the output with headers where appropriate. Maintain the original meaning while improving readability for a developer audience.",
    explanation: [
      "Added a specific role (senior technical writer) to guide the AI's perspective",
      "Specified the desired output qualities: clear, concise, well-structured",
      "Included formatting instructions (headers, short paragraphs)",
      "Defined the target audience (developers) for appropriate tone",
      "Added constraints (active voice, plain language) to prevent verbose output",
    ],
    alternatives: {
      concise:
        "Rewrite this text for clarity. Use active voice, short paragraphs, and plain language. Target audience: developers.",
      detailed:
        "You are a senior technical writer with 10+ years of experience writing developer documentation. Your task is to rewrite the following text. Requirements: (1) Use clear, concise language with no jargon unless necessary. (2) Structure with headers, bullet points, and short paragraphs. (3) Use active voice throughout. (4) Maintain all original technical accuracy. (5) Target audience is intermediate developers. (6) Keep the total length within 20% of the original. Please provide the rewritten version followed by a brief summary of key changes made.",
      professional:
        "As a technical communications specialist, please revise the following content to meet our documentation standards. The revision should prioritize clarity, maintain technical accuracy, and follow our style guide: active voice, concise paragraphs (3-4 sentences max), and appropriate use of formatting elements. Deliverable: revised text ready for publication.",
    },
  },
  {
    improved:
      "Act as an experienced code reviewer. Analyze the following code snippet for: (1) potential bugs or edge cases, (2) performance issues, (3) readability improvements, and (4) security vulnerabilities. For each issue found, explain the problem, its severity (low/medium/high), and provide a corrected code example.",
    explanation: [
      "Assigned a specific expert role (code reviewer) for focused analysis",
      "Broke the task into numbered categories for structured output",
      "Added severity ratings to help prioritize fixes",
      "Required corrected code examples, not just descriptions",
      "Specified edge cases and security — often missed in vague review requests",
    ],
    alternatives: {
      concise:
        "Review this code for bugs, performance issues, and security vulnerabilities. List each issue with severity and a fix.",
      detailed:
        "You are a principal software engineer conducting a thorough code review. Analyze the following code across these dimensions: (1) Correctness — identify bugs, edge cases, and logic errors. (2) Performance — flag O(n²) patterns, unnecessary allocations, or blocking operations. (3) Security — check for injection, XSS, CSRF, and data exposure risks. (4) Maintainability — suggest naming improvements, decomposition opportunities, and documentation needs. (5) Testing — identify untested paths and suggest test cases. For each finding, provide: the line number, severity (critical/high/medium/low), explanation, and a corrected implementation. Conclude with an overall assessment and top 3 priority fixes.",
      professional:
        "Please conduct a comprehensive code review of the attached snippet following our engineering standards. Evaluate correctness, performance, security posture, and maintainability. Document findings in our standard format: issue description, severity classification, affected lines, and recommended remediation. Prioritize findings by business impact.",
    },
  },
  {
    improved:
      "Generate a detailed project plan for building a REST API. Include: (1) technology stack recommendations with justification, (2) database schema design, (3) endpoint specifications with request/response examples, (4) authentication strategy, (5) error handling approach, and (6) a phased timeline with milestones. Assume a team of 2 backend developers and a 4-week deadline.",
    explanation: [
      "Transformed a vague request into specific numbered deliverables",
      "Added real-world constraints (team size, deadline) for practical output",
      "Required justifications for recommendations, not just choices",
      "Included often-forgotten aspects: error handling, auth strategy",
      "Specified request/response examples for actionable endpoint specs",
    ],
    alternatives: {
      concise:
        "Create a REST API project plan covering: tech stack, database schema, endpoints, auth, and timeline. Team: 2 devs, deadline: 4 weeks.",
      detailed:
        "You are a senior solutions architect planning a new REST API project. Create a comprehensive project plan that includes: (1) Technology Stack — recommend framework, language, database, caching layer, and deployment platform with pros/cons for each choice. (2) Database Design — provide an ERD with table schemas, relationships, indexes, and migration strategy. (3) API Specification — list all endpoints with HTTP methods, URL patterns, request bodies, response schemas, status codes, and rate limits. (4) Authentication & Authorization — design the auth flow (OAuth2/JWT/API keys), role-based access control, and token refresh strategy. (5) Error Handling — define error response format, logging strategy, and monitoring alerts. (6) Testing Strategy — unit, integration, and load testing approach. (7) Timeline — break into 2-week sprints with specific deliverables, dependencies, and risk mitigation. Constraints: 2 backend developers, 4-week deadline, must support 10k concurrent users.",
      professional:
        "As our technical lead, please develop a project plan for the proposed REST API initiative. The plan should address architecture decisions, data modeling, API contract design, security requirements, and delivery timeline. Please structure the document for executive review with technical appendices. Key constraints: 2 FTE backend engineers, 4-week delivery window.",
    },
  },
];

// Returns a mock response — cycles through examples based on input length
export function getMockResponse(originalPrompt: string): ImproveResponse {
  const index = originalPrompt.length % mockResponses.length;
  return mockResponses[index];
}
