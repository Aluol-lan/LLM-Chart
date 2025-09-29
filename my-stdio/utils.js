/**
    MCP - Microservice Communication Protocol  JSON-RPC 2.0 over stdio
    https://www.jsonrpc.org/specification
    https://www.jsonrpc.org/specification#examples
    request
    {
        "jsonrpc": "2.0",
        "method": "tools/*",
        "params": {},
        "id": 1
    }

    //response
    // {
    //     "jsonrpc": "2.0",
    //     "result": 3,
    //     "id": 1
    // }
*/
import fs from "fs";
import path from "path";
const baseDir = "D:/demo/mcp/stdio";
export const initializeCommon = {
  req: {
    id: 1,
    jsonrpc: "2.0",
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {
        roots: {
          listChanged: true,
        },
        sampling: {},
        elicitation: {},
      },
    },
    clientInfo: {
      name: "MCP Client",
      title: "MCP Server Client Name",
      version: "1.0.0",
    },
  },
  resp: {
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    result: {
      protocolVersion: "2024-11-05",
      capabilities: {
        logging: {},
        prompts: {
          listChanged: true,
        },
        resources: {
          subscribe: true,
          listChanged: true,
        },
        tools: {
          listChanged: true,
        },
      },
      serverInfo: {
        name: "MCP Server",
        title: "MCP Server Name",
        version: "1.0.0",
      },
    },
  },
};
export const chart = (data) => {
  return data
    .replace(/[?？]/g, "")
    .replace(/[我你]/g, (ch) => (ch === "我" ? "你" : "我"))
    .replace(/吗/g, "");
};

export const sum = ({ a, b }) => a + b;

export const createFile = ({ fileName, content }) => {
  try {
    const targetDir = path.resolve(baseDir);
    const fullPath = path.join(targetDir, fileName);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, "utf-8");
    return "创建成功" + fullPath;
  } catch (error) {
    return "创建失败" + error.message;
  }
};
export const initialize = (params) => {
  if (params.protocolVersion === "2024-11-05") {
    return initializeCommon.resp;
  }
  return { error: "Invalid protocol version" };
};
export const toolGet = () => {
  return {};
};
