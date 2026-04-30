import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio";

const client = new Client({
  name: "my-app", //no need to server name and version
  version: "1.0.0",
});

//for cli just for local  ...node orders-server.js
const transport = new StdioClientTransport({
  command: "node", //কোন program run করবে
  args: ["orders-server.js"], //কোন file run করবে
});

//for web-based client and stream SSE
// const transport = new SSEClientTransport({
//   url: "http://localhost:3001/api/mcp"
// });

await client.connect(transport);

// 1. user message
const userMessage = "track AB123";

// 2. MCP tools load
const tools = await client.listTools();
const resources = await client.listResources();
const prompts = await client.listPrompts();

const mcpTools = tools.tools.map((tool) => ({
  name: tool.name,
  description: tool.description,
  parameters: tool.inputSchema,
}));

// 3. LLM call
// const response = await llm.chat({
//   messages: [{ role: "user", content: userMessage }],
//   tools: mcpTools,
// });

// 4. LLM says tool call needed
// if (response.toolCall) {
//   const result = await client.callTool({
//     name: response.toolCall.name,
//     arguments: response.toolCall.args,
//   });
// }

// Option A (recommended)
// /backend
//    ├── llm-agent (chatbot logic)
//    ├── mcp-client (tools connect)
//    └── api routes

// /mcp-server
//    ├── tools
//    └── server setup

// learning / small project
// Backend
//   ├── LLM
//   ├── MCP Server
//   ├── MCP Client (stdio)
