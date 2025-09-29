import * as utils from "./utils.js";
process.stdin.setEncoding("utf8");
// process.stdout.write('占用的PID：' + process.pid + "\n");

process.stdin.on("data", function (data) {
  const req = JSON.parse(data);
  const method = req.method;
  const params = req.params;
  if (!req || !method || !params) {
    process.stdout.write('{"jsonrpc": "2.0","error": {"code": -32600,"message": "Invalid Request"},"id": null}' + "\n");
    return;
  }
  const result = utils[method](params)

  const resp = {
    jsonrpc: req.jsonrpc,
    result: result,
    id: req.id,
  };
  process.stdout.write(JSON.stringify(resp) + "\n");
});
