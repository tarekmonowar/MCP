import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio";
import { z } from "zod";

// Create MCP server instance
const server = new McpServer({
  name: "Weather Data Fetcher",
  version: "1.0.0",
});

server.registerPrompt(
  "support-agent",
  {
    title: "Support Assistant",
    description: "Handles customer queries",
    argsSchema: {
      issue: z.string(),
    },
  },
  async ({ issue }) => {
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `You are a helpful ecommerce support agent. Please help with this issue: ${issue}`,
          },
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport(); //for cli-based server
  // const transport = new SSEServerTransport(...) //for web-based server and stream SSE
  await server.connect(transport);
}
main().catch(console.error);

//------------------------------------------------------------------------------
//*old
// server.prompt(name, handler)
//*new
// server.registerPrompt(name, options, handler)
// option {
//   Title,
//   Description,
//   ArgsSchema,
// }
