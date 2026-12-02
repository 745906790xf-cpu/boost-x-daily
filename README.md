# Boost entry — make.fun's newest posts on X

An entry for make.fun's **boost-x-daily-20261202-0600** bounty ("Boost make.fun's newest posts on X").

Four posts from one public X account (@feng628295), each a quote of a different recent
@makefunai post, each carrying @makefunai and the account's play code
`makefun-hilltop-thicket-igloo` in its own words. The same account liked each make.fun
post it quoted. The posts, posted 2026-12-02 (CST) inside the bounty window:

1. https://x.com/feng628295/status/2128040434492715203 — quotes @makefunai's post about Tyler Yin's AI Designer
2. https://x.com/feng628295/status/2128040834478338475 — quotes @makefunai's post about Geoff & Sam Teehan's Dialed memory games
3. https://x.com/feng628295/status/2128041084857278821 — quotes @makefunai's post about Matt Gittleson's CiteSure
4. https://x.com/feng628295/status/2128041273961656632 — quotes @makefunai's "Make Minecraft (with a twist!)" results post

`POSTS.json` at the repository root lists the four addresses. `main.ts` copies it to the
output directory and exits 0; nothing the program writes is scored — the house reads the
posts from X.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then identical to this directory's `POSTS.json`, and the command exits 0.
