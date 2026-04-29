import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

// Create MCP server instance

const server = new McpServer({
  name: "track Tm Db",
  version: "1.0.0",
});

// Define a tool
server.tool(
  // Name of the tool
  "trackPackage",
  // Short description of what this tool does
  "Track delivery status using tracking number",
  //  Define the input schema using Zod
  {
    trackingNumber: z.string().describe("Package tracking number"),
  },
  // Define the async function that will run when the tool is called
  async ({ trackingNumber }) => {
    // You could connect to a real API here, but for now we're just simulating it
    return {
      content: [
        {
          type: "text",
          text: `Checking delivery status for: ${trackingNumber}`,
        },
      ],
    };
  },
);
