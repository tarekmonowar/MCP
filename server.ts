import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "tracking-orders",
  version: "1.0.0",
});

server.registerTool(
  "trackPackage",

  {
    title: "Track Package",
    description: "Track package delivery status",
    inputSchema: {
      trackingNumber: z.string().length(10).describe("Package tracking number"),
    },
  },

  async ({ trackingNumber }) => {
    return {
      content: [
        {
          type: "text",
          text: `Checking delivery status for: ${trackingNumber}, and its expected delivery date is 2026-12-31.`,
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🌤️  Tracking Orders MCP Server Started!");
}
main().catch(console.error);
