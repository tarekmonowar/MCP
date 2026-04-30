import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "Weather Data Fetcher", //any name but should be unique to your server to debug easily
  version: "1.0.0", //any but update when you add new tools or debug
});

// Define a tool
server.registerTool(
  // Name of the tool
  "trackPackage",

  {
    title: "Track Package",
    description: "Track package delivery status",
    inputSchema: {
      trackingNumber: z.string().length(2).describe("Package tracking number"),
    },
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

async function main() {
  const transport = new StdioServerTransport(); //for cli-based server
  // const transport = new SSEServerTransport(...) //for web-based server and stream SSE
  await server.connect(transport);
  console.error("🌤️  Weather MCP Server Started!");
}
main().catch(console.error);

//--------------------------------------------------------------------------------
//*old
// server.tool(name, description, schema, handler)

//*new
// server.registerTool(name, options, handler)
// option {
//   Title,
//   Description,
//   InputSchema,
// }

//* return format
// return {
//   content: [
//     { type: "text", text: "Order found" },
//     { type: "text", text: "Status: shipped" },
//   ],
// };

// {
//   type: "image",
//   data: "base64..."
// }

// {
//   type: "resource",
//   resource: {...}
// }

//* অনেক SDK-তে extra field থাকে:
// return {
//   content: [
//     { type: "text", text: "Package shipped" }
//   ],
//   structuredContent: {
//     status: "shipped",
//     eta: "tomorrow"
//   }
// }
