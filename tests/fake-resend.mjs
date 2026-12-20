// Stands in for Resend, so tests send through the real code without emailing anyone.
// Keeps what it gets and lists it on GET. Refuses any email with "Refuse" in the subject.
import { createServer } from "node:http";

const inbox = [];

createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.method !== "POST") return res.end(JSON.stringify(inbox));
  let body = "";
  for await (const chunk of req) body += chunk;
  const email = JSON.parse(body);
  if (email.subject.includes("Refuse")) {
    res.statusCode = 500;
    return res.end("{}");
  }
  inbox.push(email);
  res.end(JSON.stringify({ id: String(inbox.length) }));
}).listen(Number(process.argv[2]));
