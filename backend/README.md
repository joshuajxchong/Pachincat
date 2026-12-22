# Pachinkcat accounts (Supabase)

The game talks to Supabase directly from the browser, with no server of its own.

- **Sign-up and login:** Supabase Auth with email and password.
- **Saves:** table `public.progress`, one row per player, holding a JSON `data` column and `updated_at`.
- **Security:** row-level security, so a logged-in player can only read and write their own row.
- **Key:** the page holds only the publishable key. Never put the secret or service_role key in the game.

## One-time setup
1. Supabase → SQL Editor → New query. Paste `setup.sql` and click Run.
2. Once the game has a public address (for example GitHub Pages), go to Authentication → URL Configuration and set the **Site URL** to it. Email-confirmation links then return players to the game.

## How syncing works
- The game always saves on the device.
- While a player is logged in, it also uploads every 10 seconds when something has changed, and when the tab is hidden or closed.
- On login, an account that already has a save keeps it. Guest progress on the device only moves into an account that has no save yet. For the same account on the same device, the newer save wins.
