powerCreeps MULTIPLAYER
Up to 16 players. One person hosts; friends join in their web browser.
Only the host needs to install anything.


HOSTING (one time setup)

1. Install Node.js from https://nodejs.org (choose the LTS version).
2. Unzip powerCreeps-multiplayer.zip. Don't run it from inside the zip.


HOSTING (every time you play)

1. Start the server.
   Windows: double-click start.bat. If a firewall box appears, allow
            access on private networks.
   Mac:     double-click start.command. If macOS blocks it, open Terminal,
            type "sh " (with the space), drag start.command into the
            window and press Return.

2. A window opens and shows your addresses, for example:
       On this computer:       http://localhost:3000
       Friends on your Wi-Fi:  http://192.168.1.23:3000
   Keep this window open while you play.

3. On your computer, open http://localhost:3000
4. Type your name and click "Create lobby for friends".
5. Send your friends the Wi-Fi address and the 4-letter lobby code.
   If several addresses are listed, try the one starting 192.168 or 10. first.
6. Wait until everyone has joined, choose the number of computer players,
   game length and victory rule, then click "Start game".


JOINING (friends)

1. Open the address the host sent you, in Chrome, Edge, Firefox or Safari.
2. Type your name, enter the lobby code and click "Join lobby".
3. Pick a color and wait for the host to start.


FRIENDS WHO AREN'T ON YOUR WI-FI
Pick one of these.

OPTION A: PUT THE GAME ONLINE (friends just click a link)
Nobody installs anything, including you. Uses free GitHub and Render accounts.

1. At https://github.com create an account, then a new repository.
2. On the new repository page choose "uploading an existing file" and add
   index.html, server.js and package.json. Click "Commit changes".
3. At https://render.com sign up, then choose New > Web Service and connect
   that repository.
4. Set Build Command to: npm install
   Set Start Command to: node server.js
   Choose the Free instance type and create the service.
5. When it says it's live, open the address ending in .onrender.com,
   click "Create lobby for friends", and send friends that address and
   the code.

Notes: the free server sleeps after 15 minutes with no visitors and takes
about a minute to wake. Anyone who has the address can open the game. To
update it, upload the new files to the same repository.

OPTION B: TAILSCALE (runs from your computer)
1. Install Tailscale (https://tailscale.com) and sign in.
2. Each friend installs it too and signs in with their own account.
3. In the Tailscale admin console, open Machines, pick your computer,
   choose Share, and send each friend the share link.
4. Start the game server as usual. Friends open
   http://YOUR-TAILSCALE-ADDRESS:3000 (usually starts with 100.).
The free Personal plan is for non-commercial use.


IF IT LAGS
- Same Wi-Fi? Don't use Render. Run start.bat / start.command and have them
  open the "Friends on your Wi-Fi" address. It's much faster.
- Keep the host's game tab visible, and close other heavy tabs and apps on
  the host computer.
- On Render, pick the region nearest you when you create the service.
- Fewer computer players means fewer units and less data to send.


REPORTING A PROBLEM
Click "Save game log" (or "Copy game log") in the Esc menu or on the start menu.
It holds the last few games, including player names. For lag, get the log from
both the host's computer and the friend's.


GOOD TO KNOW

- The host's game tab must stay visible. If the host minimizes it or switches
  tabs, the game stalls for everyone.
- Only the host can start or pause.
- If a friend leaves, a bot takes over. If the host leaves, the game ends.
- Friends who join after the start play in the next round.
- To update: close the server window, replace the folder with the new one,
  start the server again, and have everyone reload the page.


TROUBLESHOOTING

- "node is not recognized" or "command not found": install Node.js, then
  close the window and start again.
- Friend's page won't load: check they're on the same Wi-Fi (not a guest
  network), the address includes :3000, and your firewall allows Node.js.
- "No lobby has that code": check the code. A new lobby gets a new code.
- "EADDRINUSE": the server is already running in another window.


CONTROLS

Click map        move your spawner ships (left and right click both work)
1 / 2 / 3        select ship 1, ship 2, or both
Shift + 1-8      send army to a beacon
T / F            patrol / fall back
H / G            hold position / release held units
4 / 5 / 6        pick an upgrade (faster spawning, tougher units, or a bunker repair and boost)
Q / W            orbital strike / speed burst
Esc              menu: music and effects volume, new game, game log
E / M            effects / music on or off
Space            pause (host only)
Mouse wheel      zoom (the page scrolls only when paused or in the Esc menu)
