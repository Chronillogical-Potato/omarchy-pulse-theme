# Omarchy Pulse — a live wallpaper for Omarchy

**Your desktop, alive.** Omarchy Pulse turns the [Omarchy](https://omarchy.org) wallpaper into a live scene made of your own data: a city that shows your CPU, repositories and infrastructure, a sky with the real Sun, Moon and weather, and drones for your AI agents. Around the scene, Omarchy-style panels show any live data you want.

Pulse is an **unofficial community theme built on Omarchy** by David Heinemeier Hansson ([@dhh](https://x.com/dhh)). It is not affiliated with or endorsed by Omarchy.

<img src="docs/images/hero.jpg" alt="Omarchy Pulse: the sphere scene with a glowing agent face, drones, city towers and live data panels (demo data)" width="100%">

*The default `sphere` scene, with demo data.*

Current release: **[1.9.0](https://github.com/piermark/omarchy-pulse-theme/releases/tag/v1.9.0)** · [Releases](https://github.com/piermark/omarchy-pulse-theme/releases) · [The guide](docs/GUIDE.md) · [Every command](docs/GUIDE.md#36-every-command) · [MIT license](LICENSE)

Made for **Omarchy 4.5** (Hyprland, Wayland). By [Marco Porro](https://x.com/MarcoPorro), the author of [OmarchyTV](https://github.com/piermark/omarchytv): the Live screen of OmarchyTV, now on your desktop.

**Contents:** [Install](#quick-install) · [Features](#features) · [Scenes](#scenes) · [Create a scene](#create-and-share-scenes) · [Native](#pulse-native) · [Configuration](#configuration) · [Privacy](#privacy-and-security) · [Contributing](#contributing) · [Credits](#credits) · [License](#license)

## Quick install

Run these from a terminal on the PC itself, not over SSH:

```bash
omarchy-theme-install https://github.com/piermark/omarchy-pulse-theme
~/.config/omarchy/themes/pulse/extras/install-live
```

1. The first line installs the **pulse** theme: colours, cyan-to-magenta window borders, btop, icons and three still wallpapers.
2. The second makes the wallpaper live. It installs missing dependencies (`python-gobject`, `gtk-layer-shell`, `webkit2gtk-4.1`, `ffmpeg`, `playerctl`), asks for your city for the weather, writes your configuration without overwriting an existing one, and starts Pulse.

Pulse starts at every login while the **pulse** theme is active, and stops when you choose another theme.

Optional packages for music, detecting every device on your network, and the voice:

```bash
sudo pacman -S cava fping espeak-ng
```

Run the `extras/install-live` commands in the table from `~/.config/omarchy/themes/pulse`.

| To | Run |
|---|---|
| Use the live wallpaper with every theme, in that theme's colours | `extras/install-live --always` |
| Go back to the pulse theme only | `extras/install-live --theme` |
| Update | Run the two install lines again, then `omarchy-pulse doctor` |
| Check dependencies, configuration and sources | `omarchy-pulse doctor` |
| Watch the logs | `journalctl --user -u omarchy-pulse -f` |
| Restart | `systemctl --user restart omarchy-pulse` |
| Uninstall the live wallpaper | `extras/install-live --remove` |

If you installed [pulse-native](#pulse-native), remove it before uninstalling Pulse. Uninstalling keeps your configuration and sources in `~/.config/omarchy-pulse/`: delete that folder to forget them. The **pulse** theme itself stays installed.

To look at Pulse in a browser with demo data, run `omarchy-pulse serve --demo` and open the printed URL.

## Features

### A city that shows your machine

<img src="docs/images/scene-skyline.jpg" alt="The skyline scene without panels: CPU towers, repository towers, agent drones and the New York skyline (demo data)" width="100%">

- **Your PC.** The skyline has one tower per CPU core, as tall as its load, and the lit windows follow your RAM. The horizon beats faster when the PC works, the grid on the floor moves with the CPU, and the aurora is your network traffic. An alert sends a shockwave through the city with an **INCOMING** banner. ([Scene guide](docs/GUIDE.md#2-the-scene))
- **Real cities.** Behind the towers stands the skyline of your city and its landmarks, from more than 90 cities on every continent: the Colosseum in Rome, the Eiffel Tower in Paris, the Burj Khalifa and many more. It follows your weather's city, or you can pick one with `skyline = "tokyo"`. ([Your real city](docs/GUIDE.md#22-your-real-city))
- **Real light.** The real Sun and Moon light the towers, the floor and the air. Buildings have volume and reflections, a distant city turns its windows on at dusk, and mist sits between the buildings. `polish = false` gives the plain look. ([The look](docs/GUIDE.md#76-the-look-18))
- **The LED sphere.** In the default scene, a turning globe shows the clock, weather, CPU, news, a camera, the music spectrum or your agent's face. It turns red for an alert and shows the countdown during focus. Choose `sphere = "real"` (one continuous image) or `"led"` (separate lights). ([The LED sphere](docs/GUIDE.md#15-the-led-sphere))
- **Your network.** Every device on your network is a car of light; a new one blinks and raises an alert. Nothing leaves the PC. ([Network on the grid](docs/GUIDE.md#20-your-network-on-the-grid))

### AI agents and code

- **One drone per agent and repository.** Each AI agent or long job flies over the city with a tag such as `claude · omarchytv · editing`. An agent that moves between folders of the same repository keeps its drone; outside a Git repository, the folder names the drone. A working drone scans the city, a waiting one blinks amber, a finished one lands green with fireworks and a failed one lands red. With `agents_as = "robots"` or `"both"`, agents walk on the floor too. ([AI agents as drones](docs/GUIDE.md#16-ai-agents-as-drones))
- **Supported agents.** OpenCode, Claude Code, Codex, Gemini CLI, Copilot CLI, Pi, Grok Build and Hermes Agent connect through their own hooks or plugins. Claude Duet, Meta Muse and other cloud agents can join through their desktop notifications. ([All your AI agents](docs/GUIDE.md#62-all-your-ai-agents-their-health-and-working-together-16))
- **Health and collaboration.** Each drone's tag shows how often its runs end well. Agents in the same repository are linked by a line of light.
- **Repositories as towers.** Each repository is a tower as tall as this week's commits, with a beacon for its CI. Every commit lowers a new floor, a crane works where an agent works, uncommitted changes raise scaffolding, and a red CI starts a fire. ([The Git city](docs/GUIDE.md#23-the-git-city), [Construction site](docs/GUIDE.md#50-the-code-construction-site-15))

```bash
omarchy-pulse hook setup                                  # what to add to each agent's configuration
omarchy-pulse hook install opencode                       # or: pi
omarchy-pulse agent grok working "reading the issue"      # any agent or script
omarchy-pulse agent grok done
omarchy-pulse watch build -- make release                 # a drone while the command runs
```

To see your repositories as a forest or your agents as mechanics, choose the `canopy` or `garage` scene below.

### Sky, space and weather

<img src="docs/images/city-night.jpg" alt="The city at night under a clear sky with stars, constellations, planets and two planes (demo data)" width="100%">

- **Real night sky.** Stars, constellations, the Moon in its real phase, Venus, Mars, Jupiter and Saturn where they are, and meteor showers, computed for your city. Solar and lunar eclipses appear at their real time when you can see them. ([Night sky](docs/GUIDE.md#37-the-real-night-sky), [Eclipses](docs/GUIDE.md#49-eclipses-15))
- **Weather and air.** Sun, clouds, rain with near and far drops, snow, hail, fog and thunderstorms, with the real wind. Poor air brings haze, and pollen floats in the light. ([Weather](docs/GUIDE.md#39-every-kind-of-weather), [Air](docs/GUIDE.md#40-the-air-you-breathe))
- **Planes and space.** The real planes over you carry tags with their flight, route, height and speed. See the ISS, Starlink trains, rocket launches, auroras during geomagnetic storms and solar flares. ([Planes](docs/GUIDE.md#29-the-planes-over-you), [Space](docs/GUIDE.md#24-space-over-your-city), [Starlink](docs/GUIDE.md#38-starlink-trains))
- **Earth and holidays.** Real earthquakes and tsunamis reach the city. In December there are Christmas lights and a tree, and on New Year's Eve a countdown and fireworks. ([Earthquakes](docs/GUIDE.md#33-earthquakes-and-tsunamis), [Holidays](docs/GUIDE.md#48-the-holidays-15))

```bash
omarchy-pulse sky            # the Moon, planets, meteor shower, next Starlink train and launch, and the air
```

### Your desktop and your day

<img src="docs/images/noir-panels.jpg" alt="The noir scene with live panels, robots, an electric car and candles for expiring items (demo data)" width="100%">

- **Omarchy in the city.** Your Hyprland workspaces are a tower, with a lit window for each app and ivy that grows with your uptime. A hot-air balloon brings Omarchy tips from your key bindings, pending updates pile up as parcels, and a road sign warns when an update needs manual intervention. Now and then a plane tows a banner thanking Omarchy. ([Workspaces, tips and updates](docs/GUIDE.md#64-the-workspaces-tower-and-the-ivy-16), [Banner plane](docs/GUIDE.md#46-the-banner-plane))
- **It sees you.** The face's eyes follow your pointer. It falls asleep when you leave, and when you come back it tells you what happened while you were away. ([Presence](docs/GUIDE.md#19-the-face-that-sees-you-and-while-you-were-away))
- **Focus and a growing city.** `omarchy-pulse focus 25 "write the guide"` quiets the wallpaper and starts a countdown. Every finished focus session builds a building, a streak keeps the lights on, and every week in a row raises a monument. ([The city that grows](docs/GUIDE.md#28-the-city-that-grows-with-you))
- **Music and celebrations.** With [cava](https://github.com/karlstav/cava), the city moves with your music and can take the colours of the album cover. Fireworks celebrate finished agents, focus sessions and resolved alerts. ([Music, fireworks and focus](docs/GUIDE.md#17-music-fireworks-and-focus), [Music colours](docs/GUIDE.md#67-the-colours-of-your-music-16))
- **Calendar and heartbeat.** Your next meetings arrive as trains of light, and the voice tells you five minutes before. Connect your watch and the horizon can beat with your heart, which never leaves your PC. ([Calendar](docs/GUIDE.md#31-your-calendar-is-a-station), [Heartbeat](docs/GUIDE.md#25-your-heartbeat))
- **Voice and AI.** An optional offline voice with [piper](https://github.com/rhasspy/piper) or espeak-ng speaks English, Italian, Spanish, French or German. Hold a key and talk to the sphere ("hey sphere", English or Italian, offline with whisper.cpp or faster-whisper), or ask in writing with `omarchy-pulse ask "is everything fine?"`. Questions Pulse cannot answer can go to a local model through Ollama. ([Voice](docs/GUIDE.md#21-the-voice), [Hey sphere](docs/GUIDE.md#27-hey-sphere), [Local AI](docs/GUIDE.md#70-ask-the-sphere-with-a-local-ai-16))
- **Sound.** An optional quiet soundscape plays rain, wind, planes, thunder and the station. ([Sound](docs/GUIDE.md#41-the-sound-of-your-city))
- **Diary and recaps.** Pulse makes a short video diary of your day, your week in a minute on Sunday night, and **Pulse Wrapped**, your year as a video, on 31 December. ([Diary and week](docs/GUIDE.md#69-your-days-diary-and-your-week-16), [Pulse Wrapped](docs/GUIDE.md#44-pulse-wrapped))
- **Friends.** Exchange a crew code and your friends' agents fly in your sky and yours in theirs, sealed end to end. Their cities can also stand on your horizon, sharing only numbers. ([Crew](docs/GUIDE.md#26-the-crew), [Friends' neighbourhood](docs/GUIDE.md#74-the-friends-neighbourhood-16))

```bash
omarchy-pulse focus 25 "write the guide"     # omarchy-pulse focus off to stop
omarchy-pulse fireworks "pushed"
omarchy-pulse crew new                       # a code for your friends
omarchy-pulse timelapse today                # your day so far, as a video
omarchy-pulse recap                          # your week
omarchy-pulse wrapped                        # your year so far
```

### Home, servers and network

- **Smart home and car.** The doorbell turns the sphere into the door camera. Your home's energy flows as a river, and your electric car parks in the city and shows its charge (Tessie or Home Assistant). Home Assistant sensors show the age of their last report, so a stale value does not look healthy. ([Home](docs/GUIDE.md#32-your-home), [Energy](docs/GUIDE.md#54-the-energy-of-your-home-15), [Car](docs/GUIDE.md#35-your-electric-car))
- **Lights and phone.** Home Assistant lights, Philips Hue, a Philips TV's Ambilight and WLED strips can react to alerts, lightning and fireworks. Alexa, Google Home and Sonos can speak for Pulse, and your phone gets notifications through ntfy. ([Lights](docs/GUIDE.md#42-the-lights-of-your-room-and-alexa), [WLED](docs/GUIDE.md#71-wled-your-led-strips-16), [Phone](docs/GUIDE.md#43-your-phone))
- **Infrastructure.** With `[datacenter] panels = [...]`, every VM, container or host is a hall in the city, and lightning strikes one that goes down. A panel in trouble brings a cloud over the city, or a storm when it is critical. With Zabbix, an optional double click on the storm acknowledges it. ([Datacenter](docs/GUIDE.md#77-your-datacenter-is-a-district-of-the-city-18), [Infrastructure weather](docs/GUIDE.md#52-the-weather-of-your-infrastructure-15))
- **Containers and backups.** Docker and Podman containers and your AI bots walk around as robots. Backups are trucks driving to the vault, smoking when they fail. ([Robots](docs/GUIDE.md#45-robots-on-the-floor), [Backups](docs/GUIDE.md#73-backups-as-trucks-a-calmer-second-monitor-focus-and-the-radar-16))
- **Expiry candles.** Certificates, domains and licences are candles that burn down: amber at 14 days, red at 3. ([What expires](docs/GUIDE.md#51-what-expires-15))
- **Pulse Net (beta).** Read-only and off by default, it draws switches (SNMP, LLDP), firewall walls (FortiGate, OPNsense, pfSense), Wi-Fi clients (UniFi, MikroTik, OpenWrt), hosts and VMs (Proxmox, vCenter), backups (restic, Proxmox Backup Server, Veeam) and intruders (CrowdSec, Wazuh). It includes a read-only terminal, `omarchy-pulse term`, and a **NOC mode** that keeps incidents on screen until someone acknowledges them. ([Pulse Net](docs/GUIDE.md#57-pulse-net-15-beta-read-only), [NOC mode](docs/GUIDE.md#58-noc-mode-15-beta))

### Panels and live data

Built-in panels show the system (CPU, every core, RAM, GPU, temperature, disk, battery), network, weather ([Open-Meteo](https://open-meteo.com), no key), now playing ([playerctl](https://github.com/altdesktop/playerctl)), your last notifications (Omarchy 4.5 or mako), GitHub releases, commits and notifications, a clock and a ticker. A news panel carries Omarchy releases and DHH's posts, and headlines can trigger effects with `[[news.rule]]`. Turn built-in panels off in `[builtin]`. ([Built-in panels](docs/GUIDE.md#10-built-in-panels))

Each `[[source]]` in `~/.config/omarchy-pulse/pulse.toml` adds a panel:

```toml
[[source]]
name = "nas"
title = "nas · disk"
command = "ssh nas df --output=pcent /volume1 | tail -1"   # anything that prints something
every = 300
warn_above = 80
crit_above = 92          # amber, red, and INCOMING when it crosses
```

| Source | What it does |
|---|---|
| `command = "..."` | Runs every `every` seconds; what it prints is the data |
| `stream = "..."` | Keeps running; every line is an update (`mosquitto_sub`, `journalctl -f`, `tail -f`) |
| `url = "..."` | JSON (pick a part with `path = "data.0.value"`), text or an image; supports `headers = { ... }` |
| `file = "..."` | Read again when it changes: text, JSON or an image |
| `camera = "rtsp://..."` | A live thumbnail through ffmpeg (`fps = 2`); `snapshot = true` polls an image URL |
| `push = true` | Waits for `omarchy-pulse push` |

What a source prints decides the panel: a number is a big value with a sparkline, text is typed out, and JSON can be a list or status tiles (`{"items": [...]}`), a table (`{"rows": [[k, v]]}`), a value or gauge (`{"value", "unit"}`) or a chart (`{"series": [...]}`). Any of them can add `"level": "ok" | "info" | "warn" | "crit"`, `"title"` and `"note"`. ([Output formats](docs/GUIDE.md#5-what-a-source-can-print))

Other keys: `title`, `icon` (a Nerd Font glyph), `slot = "left" | "right" | "center" | "ticker" | "auto"`, `order`, `type`, `timeout`, `click` (a command to run when you click the panel), `private = true` (hidden while you share the screen) and `notify = true` (also a desktop notification).

**Arrange the panels** with `omarchy-pulse layout edit`: drag them where you want, hide the ones you don't need, and save on screen. `omarchy-pulse layout reset` restores the default layout. ([Layout](docs/GUIDE.md#63-move-and-hide-the-panels-16))

**AI brief.** `command = "pulse-ai claude -p"` adds a short brief of what needs you first. Use `pulse-ai ollama run llama3.2` to keep it on your PC, or any other CLI such as `codex exec` or `gemini -p`. Private panels are left out. ([AI on your wallpaper](docs/GUIDE.md#8-ai-on-your-wallpaper))

**Built-in helpers:** `pulse-ping` (hosts as tiles), `pulse-systemd` (failed units), `pulse-table` (lines to a table), `pulse-feed` (any RSS/Atom feed) and `pulse-ai`. Your own scripts go in `~/.config/omarchy-pulse/sources/`, which is on the PATH of every source. The default `pulse.toml` has examples you can uncomment.

**Push data** from a script, a cron job or a Git hook:

```bash
omarchy-pulse push deploy 72 --type gauge --title "deploy"
make && omarchy-pulse push build ok --level ok || omarchy-pulse push build failed --level crit
omarchy-pulse push door ~/Pictures/doorbell.jpg
curl -s -X POST -H "X-Pulse-Token: $(cat ~/.config/omarchy-pulse/token)" \
     --data '{"value": 21.5, "unit": "°C"}' http://127.0.0.1:47800/api/push/temperature
```

When you save `pulse.toml`, streams, cameras and the processes they started stop and restart cleanly. A command that runs past its timeout also stops its child processes.

### Community sources

[`community/`](community/) holds ready-made sources. Each folder has the script, a `source.toml` block to paste into `pulse.toml` and a short README.

| Source | Shows |
|---|---|
| [Zabbix](community/zabbix/) | Current problems as status tiles; optional acknowledgement |
| [Proxmox](community/proxmox/) | Virtual machines and containers as status tiles |
| [Docker](community/docker/) | Running containers and their status |
| [Home Assistant](community/homeassistant/) | Entities with the age of their last report |
| [UniFi](community/unifi/) | WAN rate and the busiest clients |
| [GitHub Actions](community/github-actions/) | Recent workflow runs as status tiles |
| [Hacker News](community/hn-rss/) | Front-page headlines in the ticker |

```bash
cp community/zabbix/pulse-zabbix ~/.config/omarchy-pulse/sources/
chmod +x ~/.config/omarchy-pulse/sources/pulse-zabbix
```

Then paste `community/zabbix/source.toml` into `~/.config/omarchy-pulse/pulse.toml`. If you don't have a clone of this repository, the same files are in `~/.config/omarchy/themes/pulse/community/`. See the [cookbook](docs/GUIDE.md#9-cookbook) for more recipes, including MQTT and cameras.

### Your own wallpaper and colours

- **Colours.** Pulse follows your Omarchy theme by default. `[colors] preset` can also be `"synthwave"`, `"matrix"`, `"amber"`, `"ice"`, `"vapor"` or `"inferno"`, and you can change single colours with, for example, `accent = "#39e1ff"`. ([Colours](docs/GUIDE.md#18-colours-news-clicks-and-the-sun))
- **Your own picture.** Set `wallpaper = "~/Pictures/city.jpg"`, or `wallpaper = "omarchy"` for your theme's background. `wallpaper_mode = "live"` keeps weather, planes and fireworks on top; `"panels"` shows only the panels. `wallpaper_colors = "picture"` takes the panels' colours from the picture. ([Your own wallpaper](docs/GUIDE.md#60-your-own-wallpaper-151))
- **A theme from a picture.** `omarchy-pulse theme from-wallpaper PICTURE NAME` creates an Omarchy theme from a picture's colours for you to review. Pulse never applies it by itself. ([Theme from your wallpaper](docs/GUIDE.md#68-a-theme-from-your-wallpaper-16))
- **Still wallpapers.** The theme includes `01-pulse-skyline`, `02-pulse-orbit` and `03-pulse-sphere`, which Omarchy's next-background key switches between. You see them while Pulse is off or starting; they don't change the live scene.

## Scenes

Eleven scenes come with Pulse. Pick one with `scene` in the `[pulse]` section of `~/.config/omarchy-pulse/pulse.toml`, or switch in one line:

```bash
sed -i 's/^scene = .*/scene = "noir"/' ~/.config/omarchy-pulse/pulse.toml
```

The wallpaper changes within about 3 seconds; `omarchy-pulse reload` switches now. `omarchy-pulse scene list` shows every scene you have. `sphere` is the default.

The gallery below shows the scenes without panels.

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/images/scene-sphere.jpg" alt="The sphere scene (demo data)" width="100%"><br><b><code>sphere</code> — default</b><br>A giant LED globe in the middle of the city. It shows the clock, weather, CPU, news, cameras, alerts and the face of your AI agent.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-skyline.jpg" alt="The skyline scene (demo data)" width="100%"><br><b><code>skyline</code></b><br>The city of your CPU cores around a wireframe core that beats with the load.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-orbit.jpg" alt="The orbit scene (demo data)" width="100%"><br><b><code>orbit</code></b><br>Each CPU core is a moon orbiting a larger core. Busier cores move faster.</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><img src="docs/images/scene-calm.jpg" alt="The calm scene (demo data)" width="100%"><br><b><code>calm</code></b><br>A still grid with the same data, lighter on the PC.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-noir.jpg" alt="The noir scene (demo data)" width="100%"><br><b><code>noir</code></b><br>A futuristic megacity in endless rain, with searchlights, neon and flying cars. A big screen replaces the sphere.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-hacker.jpg" alt="The hacker scene (demo data)" width="100%"><br><b><code>hacker</code></b><br>Phosphor green or neon noir, with a radar sweeping your network. Set <code>hacker_style</code>.</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><img src="docs/images/scene-canopy.jpg" alt="The canopy scene (demo data)" width="100%"><br><b><code>canopy</code> — CommitCanopy</b><br>One tree per Git repository at a crimson sunset. Trees grow with the week's commits and show CI and agent activity.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-garage.jpg" alt="The garage scene (demo data)" width="100%"><br><b><code>garage</code> — BuildGarage</b><br>A workshop where your PC is a coupe on a lift and your AI agents are mechanics, with a CI board and system gauges.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-mars.jpg" alt="The mars scene (demo data)" width="100%"><br><b><code>mars</code></b><br>A Mars colony: the dome is your machine, rovers are your agents, launch pads are your repositories and pods are your services.</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><img src="docs/images/scene-monolith.jpg" alt="The monolith scene (demo data)" width="100%"><br><b><code>monolith</code></b><br>A crystal floating over a mirror lake is your machine. Agents orbit it as shards, repositories are pylons and services are cubes.</td>
    <td width="33%" valign="top"><img src="docs/images/scene-pond.jpg" alt="The pond scene (demo data)" width="100%"><br><b><code>pond</code></b><br>A night pond where every AI agent is a fish and every repository is a water lily with its CI as the flower.</td>
  </tr>
</table>

- In **canopy**, a green CI lights blossoms, a failed CI turns the leaves red, and an agent lights the tree it works on: amber when it waits for you, red when it failed.
- In **garage**, each mechanic shows its agent's state (working, idle, waiting, failed or done). The board on the back wall shows each repository's CI, and the instruments show CPU, GPU, RAM, disk and network.
- In **mars**, your rain becomes a dust storm, wind raises dust devils and snow becomes frost. Mars and monolith adapt their detail to your PC; click anything in them to read it. ([Mars](docs/GUIDE.md#80-mars-another-world-18), [Monolith](docs/GUIDE.md#79-monolith-a-scene-that-comes-with-pulse-18))

### Community scenes gallery

Open `omarchy-pulse scene editor` and press **Community**, or install a scene from the terminal:

```bash
omarchy-pulse scene gallery
omarchy-pulse scene get blackout-room
```

Then set `scene = "blackout-room"` under `[pulse]`.

<table>
  <tr>
    <td width="33%" valign="top"><img src="community/scenes/container-aquarium/preview.webp" alt="Preview of the container-aquarium community scene" width="100%"><br><b><a href="community/scenes/container-aquarium/"><code>container-aquarium</code></a></b><br>A fish for every container in your <code>docker</code> panel.</td>
    <td width="33%" valign="top"><img src="community/scenes/green-build-rocket/preview.webp" alt="Preview of the green-build-rocket community scene" width="100%"><br><b><a href="community/scenes/green-build-rocket/"><code>green-build-rocket</code></a></b><br>A rocket lifts off when your CI passes again.</td>
    <td width="33%" valign="top"><img src="community/scenes/moonlit-garden/preview.webp" alt="Preview of the moonlit-garden community scene" width="100%"><br><b><a href="community/scenes/moonlit-garden/"><code>moonlit-garden</code></a></b><br>A flower per repository, fireflies for your agents and the real Moon.</td>
  </tr>
  <tr>
    <td width="33%" valign="top"><img src="community/scenes/agent-bell/preview.webp" alt="Preview of the agent-bell community scene" width="100%"><br><b><a href="community/scenes/agent-bell/"><code>agent-bell</code></a></b><br>A lantern per AI agent; a bell rings when one is waiting for you.</td>
    <td width="33%" valign="top"><img src="community/scenes/homelab-tower/preview.webp" alt="Preview of the homelab-tower community scene" width="100%"><br><b><a href="community/scenes/homelab-tower/"><code>homelab-tower</code></a></b><br>A server rack that grows with the power your homelab draws.</td>
    <td width="33%" valign="top"><img src="community/scenes/blackout-room/preview.png" alt="Preview of the blackout-room community scene" width="100%"><br><b><a href="community/scenes/blackout-room/"><code>blackout-room</code></a></b><br>A server room during a power cut, by Anatolii (<a href="https://github.com/tolixx">tolixx</a>).</td>
  </tr>
</table>

<details>
<summary>Example: connect blackout-room to your data</summary>

`blackout-room` follows three panels: `grid` (how much power comes from the grid, 0 to 100), `ups` (battery, in %) and `watts` (homelab power draw; the meter is full at 500 W). With a UPS on NUT:

```toml
[[source]]
name = "grid"
command = "upsc myups@localhost ups.status | grep -q OL && echo 100 || echo 0"
every = 30

[[source]]
name = "ups"
command = "upsc myups@localhost battery.charge"
every = 60

[[source]]
name = "watts"
command = "upsc myups@localhost ups.realpower"
every = 60
```

To try it without a UPS, use fixed numbers such as `command = "echo 100"`. See [its README](community/scenes/blackout-room/README.md).

</details>

## Create and share scenes

<img src="docs/images/editor.jpg" alt="The Pulse scene editor with the Night garden template" width="100%">

- **With the mouse.** `omarchy-pulse scene editor` opens the scene editor. Start from a template or a blank stage and add shapes, text, gauges, buildings, particles, your own pictures and backgrounds (PNG, JPEG, WebP or SVG). Make shapes follow your CPU, agents, repositories, sky or panels, repeat them for every item, animate them with keyframes and add actions such as "when CI passes, launch a rocket". Then **Save** or **Try on wallpaper**. [Editor guide](docs/EDITOR.md)
- **By describing it.** In the editor, choose **✨ Describe…** and write what you want, for example "a harbour where every container is a ship". Your own agent draws it when you set `[creator] agent = "claude -p"`, or you can copy the request into any AI and paste the reply back. ([Describe your world](docs/GUIDE.md#78-describe-your-world-18))
- **In code.** `omarchy-pulse scene new myscene` starts a JavaScript scene, and `omarchy-pulse scene lab myscene` previews it with demo data, checks it and exports a PNG or a short video. [Scenes in code](docs/SCENES.md)
- **Share it as one file.** **Export .pulse** packs the scene, its pictures, animations and actions, a preview, your name and a licence into a `.pulse` file. Open one with **Import…**, or use `omarchy-pulse scene export` and `omarchy-pulse scene import`. [Packages](docs/PACKAGES.md)

A scene package never carries commands or scripts for your sources. Pictures are checked, gallery packages must match the reviewed index, and scenes run in a sandbox without network, files or your token. They see only the numbers of your panels and the names and states of their rows, never a private panel.

## Pulse native

**[pulse-native 1.1.3](https://github.com/piermark/omarchy-pulse-theme/releases/tag/pulse-native-v1.1.3)** is an optional **pre-release** that draws Pulse on the GPU in Rust with [GPUI](https://github.com/gpui-ce/gpui-ce), the toolkit of the Zed editor, without a browser. Its code lives on the [`native` branch](https://github.com/piermark/omarchy-pulse-theme/tree/native). The web wallpaper remains the default, and OmarchyTV uses it too.

It uses the same Pulse hub, token and `pulse.toml`. It draws `sphere`, `skyline`, `orbit`, `calm`, `hacker`, `noir`, `mars`, `monolith` and `pond`, and packages made in the scene editor, including those in the Community gallery.

**What only pulse-native has:**

- **Internet status.** Outages of major AI services, cloud providers and other online services, and of your own connection. It reads public status pages; turn this off with `--status off` or `PULSE_STATUS=off`.
- **Agent cards.** Click an agent to see what it is doing and bring its terminal to the front.
- **Pip.** A small creature whose needs reflect your machine: pending updates, alerts, CPU load, disk space and your activity. Turn it off with `[pet] enabled = false`.
- **More worlds.** `station` (an orbital station over the Earth), `abyss` (an undersea base), `racks` (a server room), `moonbase`, and `city` (a distant city at dusk).
- **Extra effects.** Brighter lights, lens flares, landmarks lit by the real Sun or Moon, additional cities, a giant LED billboard in noir, and a Mars colony that follows the real time at Jezero crater.
- **Low overhead.** It draws at full resolution, including 4K and fractional scales, stays within a CPU budget, stops drawing when windows cover the monitor, and falls back to OpenGL on older Intel GPUs. It prefers hardware Vulkan drivers when they are available.

**Limitations:** pulse-native 1.1.3 does not include `canopy` or `garage`; use the web wallpaper for those. Community scenes written in JavaScript by other people do not run in it, because it has no JavaScript engine.

### Install pulse-native

Install Pulse first. The ready-made binary is for **x86_64** and needs a Wayland compositor with wlr-layer-shell (Hyprland on Omarchy) and a Vulkan or OpenGL driver.

> [!WARNING]
> The pulse-native 1.1.3 release is **unsigned**. The installer checks the download only against the `SHA256SUMS` file from the same release. This detects a broken download, but does not prove who published the files.

```bash
tmp=$(mktemp -d)
src=https://raw.githubusercontent.com/piermark/omarchy-pulse-theme
curl -fL -o "$tmp/pulse-native-get" "$src/pulse-native-v1.1.3/extras/pulse-native-get"
bash "$tmp/pulse-native-get" 1.1.3
~/.local/share/omarchy-pulse/pulse-native --version
```

The version number is needed: without one, the script skips pre-releases and installs the newest stable native release. If pulse-native does not start on your machine, the web wallpaper takes over again by itself.

```bash
native=~/.local/share/omarchy-pulse/install-native
"$native" --off       # back to the web wallpaper; keep native installed
"$native" --switch    # use the installed native renderer again
"$native" --remove    # remove pulse-native and go back to the web wallpaper
bash "$tmp/pulse-native-get" 1.1.3                      # update: run again with the newer version
```

| Option | What it sets |
|---|---|
| `--scene S` | The scene (by default `[pulse] scene`) |
| `--fps N` | Maximum frames per second (by default `[pulse] fps`) |
| `--cpu N` | Maximum share of one core, in percent (`PULSE_CPU`) |
| `--calm N` | Frames per second when nothing fast moves (`PULSE_CALM_FPS`) |
| `--gpu G` | `auto`, `gl` or `vulkan` (`PULSE_GPU`) |
| `PULSE_PERF=1` | Logs the cost of each part of a frame every five seconds |

If something goes wrong, read `journalctl --user -u omarchy-pulse -e`. For few frames per second on a big screen, try `--cpu 40 --calm 30`; for a stall on an old Intel GPU, try `--gpu gl`.

<details>
<summary>Build pulse-native from source</summary>

For other architectures, or to change the code:

```bash
sudo pacman -S --needed rust wayland libxkbcommon libxkbcommon-x11 libxcb vulkan-icd-loader fontconfig freetype2
git clone -b native https://github.com/piermark/omarchy-pulse-theme.git ~/pulse-native
cd ~/pulse-native/native
cargo build --release            # the first build takes a few minutes
./target/release/pulse-native --window    # try it in a window without installing
./install-native                 # make it your wallpaper, now and at every login
```

Update a source build with `git pull`, `cargo build --release` and `./install-native`.

</details>

Every option and how to compare native with the web wallpaper: [native README](https://github.com/piermark/omarchy-pulse-theme/blob/native/native/README.md).

## Configuration

Everything is set in `~/.config/omarchy-pulse/pulse.toml`, which is created from the commented [default file](extras/pulse/pulse.toml). Pulse reads it again within a few seconds after you save, with no restart. Edit the existing sections rather than adding a second copy of one.

```toml
[pulse]
city = "Milan"              # or latitude = 45.46 and longitude = 9.19
units = "metric"            # or "imperial"
clock = "24h"               # or "12h"
scene = "sphere"            # any scene from the gallery above
skyline = "auto"            # "auto", "off", or a city such as "tokyo"
motion = "full"             # "reduced": everything keeps still and still shows your data

[colors]
preset = "theme"            # theme | synthwave | matrix | amber | ice | vapor | inferno

[datacenter]
panels = []                 # names of your sources, for example ["proxmox", "docker"]
```

| Section | Controls |
|---|---|
| `[pulse]` | Location, scene, city skyline, your own wallpaper, framerate, quality, GPU, monitors and privacy on screen sharing |
| `[builtin]`, `[[source]]` | Built-in panels and your own data panels |
| `[colors]`, `[music]`, `[sound]`, `[voice]`, `[listen]`, `[ai]` | Colours, music, soundscape, speech, listening and local AI |
| `[git]`, `[agents]`, `[crew]`, `[creator]` | Repositories, AI agents, friends and scene creation |
| `[space]`, `[sky]`, `[starlink]`, `[storms]`, `[air]`, `[night]`, `[festive]`, `[quakes]` | Sky, weather, holidays and earthquakes |
| `[home]`, `[energy]`, `[car]`, `[lights]`, `[wled]`, `[phone]`, `[calendar]`, `[heart]` | Home, car, lights, notifications and personal data |
| `[lan]`, `[net]`, `[robots]`, `[expiry]`, `[updates]` | Network, Pulse Net, containers, expirations and updates |
| `[city]`, `[tips]`, `[news]`, `[presence]`, `[timelapse]`, `[wrapped]` | Your growing city, tips, news effects, presence and recaps |

See the [full guide](docs/GUIDE.md) for every option and [every command](docs/GUIDE.md#36-every-command).

### Performance

The web wallpaper runs at 20 frames per second on an empty desktop, drops to 8 with windows open, pauses on monitors that windows almost completely cover, and stays at 12 or less on battery. While the screen is locked or all monitors are covered, system and media data are also read less often; a temperature or disk alert can then arrive a few seconds later. Pulse sets a memory-pressure limit for WebKit's network process on WebKit versions that support it.

- `scene = "calm"` or `quality = "half"` makes it lighter; `motion = "reduced"` stops animations.
- `secondary = "simple"` keeps additional monitors calm.
- `gpu = "never"` is for a PC without a working GPU driver; on a laptop with two GPUs, `gpu_prefer = "discrete"` uses the NVIDIA or AMD one.
- `omarchy-pulse perf` measures each monitor. On recent NVIDIA drivers with 4K or several monitors, try `dmabuf = "on"`.

The web wallpaper uses about 400 MB of memory with one monitor. ([Performance guide](docs/GUIDE.md#12-light-on-the-pc))

## Privacy and security

When you share or record the screen, Pulse hides cameras, notifications, your IP, drones and every `private = true` panel until you stop. To do it by hand, run `omarchy-pulse privacy on | off | auto | toggle`.

- The hub listens only on `127.0.0.1`, and every request needs the token in `~/.config/omarchy-pulse/token` (mode 600). Camera addresses and passwords never reach the wallpaper page.
- Agent hooks send only the event, the tool's name and the project folder: never your prompts, answers or code.
- Ollama, WLED and other integrations with other devices or services are off until you set them. Ollama and WLED are reached only on this PC or your local network.
- The crew shares nothing without a code. Friends see your city only if `[crew] city = true`, and then only numbers.
- Pulse reads Arch Linux news to warn you before updates (`[updates] news = false` to stop it) and runs `checkupdates`, which never installs anything.

More in the guide: [Privacy and security](docs/GUIDE.md#11-privacy-and-security).

## Files

- `colors.toml`, `hyprland.conf`, `btop.theme`, `icons.theme`: the Omarchy theme
- `backgrounds/`: the three still wallpapers
- `extras/install-live`: installer; `extras/pulse-live`: theme-change hook and login start
- `extras/pulse/`: the engine (`omarchy-pulse`), the wallpaper and editor in `web/`, default `pulse.toml`, built-in `sources/` and agent plugins in `agents/`
- `docs/`: [guide](docs/GUIDE.md), [scene editor](docs/EDITOR.md), [scenes in code](docs/SCENES.md), [packages](docs/PACKAGES.md) and [reviewing contributions](docs/REVIEWING.md)
- `community/`: [community sources](community/) and the [community scenes](community/scenes/), whose index is written by `tools/scene-index.py`

## Changes

What changed in each version is in [GitHub Releases](https://github.com/piermark/omarchy-pulse-theme/releases), for both Pulse and pulse-native. The notes for versions before 1.7 are in the [previous README](https://github.com/piermark/omarchy-pulse-theme/blob/v1.9.0/README.md).

## Contributing

Found a bug or have an idea? **[Open a GitHub issue](https://github.com/piermark/omarchy-pulse-theme/issues)**. For a bug, include the output of `omarchy-pulse doctor` and check it for personal data first.

**Made a scene? Send it in a pull request.** Once it is merged, it appears in every Pulse user's Community gallery with your name on it.

1. Make it in the scene editor (`omarchy-pulse scene editor`), then **Export .pulse** with your name and a licence: MIT, CC0-1.0, CC-BY-4.0 or CC-BY-SA-4.0.
2. In a fork, add it as `community/scenes/NAME/NAME.pulse`, with an optional `README.md` explaining what each part means.
3. Run `python3 tools/scene-index.py`, which checks the scene, writes the preview and updates `index.json`. Commit those files.
4. Open a pull request and tick the checklist in the template.

**One scene per pull request.** Outside contributors send a separate pull request for each scene; the `community-scenes` check enforces this. Only the maintainer and collaborators can include several scenes in one pull request, for example for a release.

Use only your own art or art whose licence allows it, with no logos or characters of others and no personal data. The scene must make sense with no data, with privacy on and with reduced motion, and should be light enough (the editor shows ✓ under 8 ms). A scene folder holds only the package, its preview and its README. Wanted: a space station, a train yard, a harbour, your city, or your own idea.

**Made a source?** Open one pull request per source. Sources run on other people's PCs, so they must be read-only, keep secrets out of the files and talk only to the service they name. Wanted: Pi-hole, OctoPrint/Klipper, Uptime Kuma, Grafana, TrueNAS, Synology, Wazuh, Jellyfin and Tailscale.

All the rules are in [CONTRIBUTING.md](CONTRIBUTING.md), and [docs/REVIEWING.md](docs/REVIEWING.md) explains how contributions are reviewed.

## Credits

- Thank you to **DHH** for creating [Omarchy](https://omarchy.org), which Pulse is built on.
- [Luis Morales (lacion)](https://github.com/lacion): one drone per agent and repository, and required signature checks for pulse-native when a signing key is known.
- Anatolii ([tolixx](https://github.com/tolixx)): the [blackout-room](community/scenes/blackout-room/) scene, the [UniFi](community/unifi/) source and its security fixes, and battery detection on Apple Silicon.
- [micro23](https://github.com/micro23): profiling and patches for performance and reliability ([#44](https://github.com/piermark/omarchy-pulse-theme/issues/44)).
- [MyOwnDataCenter](https://github.com/MyOwnDataCenter): the ideas for the canopy and garage scenes ([#28](https://github.com/piermark/omarchy-pulse-theme/issues/28)).
- [KeroZelvin](https://github.com/KeroZelvin): pausing rendering on covered monitors and Omarchy 4.5 notification history.
- James Myers ([myersware](https://github.com/myersware)): filtering single CPU temperature spikes.
- Weather data by [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Satellite orbits by [CelesTrak](https://celestrak.org).
- The Omarchy icon on the banner plane comes from [Dashboard Icons](https://dashboardicons.com/icons/omarchy) (Apache-2.0).
- pulse-native is built with [gpui-ce](https://github.com/gpui-ce/gpui-ce) (Apache-2.0).

## Support

Pulse is free and MIT-licensed. If you find it useful and want to support development, you can [buy me a coffee](https://buymeacoffee.com/piermark) or sponsor me on [GitHub Sponsors](https://github.com/sponsors/piermark) — totally optional.

## License

MIT, © 2026 Marco Porro ([x.com/MarcoPorro](https://x.com/MarcoPorro)). See [LICENSE](LICENSE). Omarchy is a project by Basecamp; Pulse is an unofficial community theme, not an official one.
