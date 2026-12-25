import { push } from "../../lib/push";
export default async (req: Request) => {
  const key = new URL(req.url).searchParams.get("key");
  if (!process.env.TEST_KEY || key !== process.env.TEST_KEY) return new Response("Not allowed", { status: 401 });
  await push("Hala Madrid 🤍", "Real Madrid is playing today");
  return new Response("Sent");
};
