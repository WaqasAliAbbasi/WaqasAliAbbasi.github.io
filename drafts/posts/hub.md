# hub: one NixOS server for all my side projects, behind one passkey sign-in

Draft outline, not published. Sources: [hub](https://github.com/WaqasAliAbbasi/hub) (README, `docs/design.md`), [warden](https://github.com/WaqasAliAbbasi/warden) (README) and the project page at `/work/hub`.

## Opening: what I ran before

- I'd been paying for a DigitalOcean server for StudentBase for a while, and it was annoying to maintain.
- The box was getting old. Its certificates were renewed by a GitHub CI pipeline that would randomly time out, and then I had to run it manually from my own machine.
- To run Terraform I had to keep all its secrets and the private SSH keys around.
- I wasn't confident in the backups, or that the Docker Compose setup still worked, or whether Postgres needed an upgrade.
- I wanted to deploy new side projects without adding to the bill, so I replaced the StudentBase server with hub. I pay about the same and can keep adding projects.

## 1. What hub is

- One small NixOS VM hosts woodshed, life, mailbox, warden and a few off-the-shelf apps.
- The split that shapes everything: hub owns the box and the platform; each app's repo owns its app. Shipping an app never touches hub.
- Adding a project is an entry in hub and a manifest in the app: no DNS change, no certificate step, no SSH key in CI.

## 2. The OS is a commit

- NixOS flake in the repo; comin pulls `main` every minute and switches the box.
- Only deploys commits signed by my key (or GitHub's web-flow key), and only fast-forwards, so an old signed commit can't roll the box back.
- The whole system can be built locally in a container before pushing.

## 3. A deploy door instead of deploy keys

- The usual approach (a `deploy` user in the `docker` group, a key in every repo) is root from any app. Contrast it.
- App CI proves which repo it is with GitHub's OIDC token via opkssh. Nothing stored, nothing to leak.
- That login can run exactly one command: `hub-deploy <its app>`. No shell, no forwarding.
- Apps send a manifest (`hub.yml`), not a compose file. It can only say safe things (images, env, state under `./data`, routes to its own hostnames), so a privileged container or socket mount isn't refused, it's unsayable.
- Tradeoff to be honest about: `hub-deploy` is my own security-critical code, small and tested for every refusal.

## 4. Routing and secrets

- Wildcard `*.waqasali.dev` on IPs that outlive the server; Traefik gets a certificate per host, so a new subdomain works when an app names it.
- Secrets sops-encrypted in each repo, decrypted only on the box at deploy. Each app's secrets name their app, so a compromised repo can't read another's.

## 5. One passkey sign-in: warden

- Every app is an MCP server for Claude and most have a web page; none of them should hold passwords or sessions.
- warden: a small OAuth 2.1 server in Rust. Claude hits an app's `/mcp`, is sent to warden, approves with a passkey. The app's web page signs in the same way.
- Approving is signing in: the consent button is a passkey check bound to that request, and only works in the browser that opened it.
- Narrow tokens: 10-minute EdDSA JWTs scoped to one app, PKCE everywhere, redirects only to Claude or the app itself.
- Refresh tokens rotate; one presented twice revokes the whole grant.
- Apps verify tokens offline against `/jwks.json` and keep no auth state.

## 6. Backups and rebuilding from nothing

- Hourly restic of every app's data, with consistent copies of Postgres and SQLite first (found by header, so new apps need nothing).
- A fresh box restores its data and redeploys every kept release through the same door, with no clicks.
- Guard: an empty fresh box never becomes the newest snapshot.

## 7. Known tradeoffs

- Single box, no HA: reboots are downtime, on purpose.
- Backups are versioned, not immutable.
- Inside one app, services can reach each other.

## 8. Close

- It's been amazing. Starting a new project costs almost nothing and feels safe, so I iterate fast, and it's easy to spin one down when I'm done with it.
