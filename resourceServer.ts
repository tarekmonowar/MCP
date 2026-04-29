import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio";
import { z } from "zod";

// Create MCP server instance
const server = new McpServer({
  name: "Weather Data Fetcher",
  version: "1.0.0",
});

// Registering a static resource on the MCP server
server.registerResource(
  "flights airports",
  // URI: A unique identifier for this resource
  "flights://airports",

  {
    title: "Supported Airports",
    description: "List of supported airport codes",

    // MIME Type: Describes the format of the data being returned
    mimeType: "text/plain",
  },
  // Data Function: An async function that returns the actual content of the resource
  async () => {
    //resource input peremeter ney na, just return the data
    return {
      contents: [
        {
          uri: "flights://airports",
          text: `Supported Airports:
- JFK (New York)
- LHR (London Heathrow)
- SFO (San Francisco)`,
          mimeType: "text/plain",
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

//----------------------------------------------------------------------------------

//*old
// server.resource(uri, description, mimeType, dataFunction)

//*new
// server.registerResource(name,uri, options, dataFunction)
// option {
//   Title,
//   Description,
//   MimeType,
// }

//এক server-এ multiple tool + multiple resource add করতে পারো।
// server.registerTool(...)
// server.registerTool(...)
// server.registerResource(...)
// server.registerResource(...)

// কখন trigger হবে?
// Client/AI decide করে।
// er বলে:
// “What is your refund policy?”
// AI resource read করবে।
// যদি user বলে:
// “Track my package”

//* "docs" = "refund-policy" "faq" "company-docs"
//* "docs://guide" =  এটা resource-এর URI (unique address) "faq://shipping"
//* // MIME Type: = text/plain text/html application/json image/png text/markdown etc. (AI-কে বুঝতে সাহায্য করে data কেমন হবে)

// MIME = Multipurpose Internet Mail Extensions
