import { createServer } from "node:http";
import { parse } from "node:url";
import next from "next";
import { attachSocketServer } from "./lib/socket/server";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME ?? "0.0.0.0";
const port = Number(process.env.PORT ?? 3000);
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((request, response) => {
    const parsedUrl = parse(request.url ?? "", true);
    handle(request, response, parsedUrl);
  });

  attachSocketServer(httpServer);

  httpServer.listen(port, hostname, () => {
    console.log(`World XI Clash ready on http://${hostname}:${port}`);
  });
});
