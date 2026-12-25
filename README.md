# Matchday (Next.js + TypeScript on Netlify)

1. Push this folder to a GitHub repo.
2. Run `npx web-push generate-vapid-keys`.
3. In Netlify: Add new project > Import from GitHub > pick the repo.
4. Add environment variables: NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, CONTACT_EMAIL,
   FOOTBALL_TOKEN (football-data.org), TEST_KEY (any long random word). Then deploy.
5. iPhone: open the site in Safari > Share > Add to Home Screen. Open the icon, tap Enable notifications.
6. Add the copied text as PUSH_SUBSCRIPTION in Netlify, then redeploy.
7. Test: visit https://YOUR-SITE.netlify.app/.netlify/functions/test?key=YOUR_TEST_KEY

Every `git push` redeploys the site.
The free fixtures plan does not include Copa del Rey or Supercopa. Watch your Netlify usage in the first week.
