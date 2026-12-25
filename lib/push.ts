import webpush from "web-push";
export async function push(title: string, body: string) {
  const e = process.env;
  webpush.setVapidDetails(`mailto:${e.CONTACT_EMAIL}`, e.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, e.VAPID_PRIVATE_KEY!);
  await webpush.sendNotification(JSON.parse(e.PUSH_SUBSCRIPTION!), JSON.stringify({ title, body }), { TTL: 600, urgency: "high" });
}
