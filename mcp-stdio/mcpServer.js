// npx @modelcontextprotocol/inspector@0.16.2 可视化界面

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import fs from "fs";
import path from "path";
import { z } from "zod";
const baseDir = "D:/demo/mcp/stdio";
const server = new McpServer({
  name: "MCP Server",
  title: "MCP Server Name",
  version: "1.0.0",
});

server.registerTool(
  "sum",
  {
    title: "求和",
    description: "对两个数字进行求和",
    inputSchema: {
      a: z.number().describe("第一个数"),
      b: z.number().describe("第二个数"),
    },
  },
  ({ a, b }) => {
    // console.error('3333333') //test
    
    return {
      content: [{ type: "text", text: `求和的结果：${a + b}` }],
    };
  }
);

server.registerTool(
  "createFile",
  {
    title: "创建文件",
    description: "创建一个文件，指定文件名和内容",
    inputSchema: {
      fileName: z.string().describe("文件名"),
      content: z.string().describe("文件内容"),
    },
  },
  ({ fileName, content }) => {
    try {
      const targetDir = path.resolve(baseDir);
      const fullPath = path.join(targetDir, fileName);
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      fs.writeFileSync(fullPath, content, "utf-8");
      return {
        content: [
          { type: "text", text: `文件 ${fileName} 已创建在 ${fullPath}` },
        ],
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `创建文件失败: ${error.message}` }],
      };
    }
  }
);

server.registerTool(
    "test",
    {
      description: "测试工具",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
    () => {
      return { content: [{ type: "text", text: "OK" }] };
    }
  );
const main = async () => {
  const transport = new StdioServerTransport();
  await server.connect(transport);
};
main().catch(console.error);