# Cenit

Design system for websites, apps and slides. 42 components in HTML and React, 6 palettes, light and dark themes.

![The same cover in all six palettes](screenshots/palettes.png)

## Use it with an AI

Cenit comes as a **skill**: a folder with the rules, styles and components that an AI reads before it designs. Install it once, then ask for things in plain language.

| You use | Do this |
|---|---|
| Claude (web, desktop or mobile) | [Upload the skill](#claude) |
| Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot | [Run one command](#coding-agents) |
| ChatGPT | [Upload the skill or attach two files](#chatgpt) |
| Gemini, or any other chat | [Attach two files](#any-other-chat) |

### Claude

1. Download [cenit-skill.zip](https://github.com/KevAyala/cenit/raw/main/downloads/cenit-skill.zip). Do not unzip it.
2. On a computer, open [claude.ai/customize/skills](https://claude.ai/customize/skills).
3. Click **+**, then **Create skill**, then **Upload a skill**, and choose the file. If your sidebar shows **Plugins** instead of **Customize**, go there and click **Add**, then **Upload plugin**.
4. Check that `cenit` is in the list and turned on.
5. Start a new chat and ask for something:

> Use the Cenit skill to build a landing page for a film festival. Medusa palette.

If you cannot upload skills, turn on code execution in **Settings > Capabilities**. Skills need it.

### Coding agents

Works with Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot and other agents that support skills. You need [Node.js](https://nodejs.org).

1. Open a terminal in your project folder.
2. Run:

   ```bash
   npx skills add KevAyala/cenit
   ```

3. Choose your agents when it asks. To have Cenit in all your projects, add `-g` to the command.
4. Restart the agent and ask:

> Use the Cenit skill to redesign this page. Aqua palette.

To get the latest version later, run `npx skills update`.

**Without the command:** unzip [cenit-skill.zip](https://github.com/KevAyala/cenit/raw/main/downloads/cenit-skill.zip) and copy the `cenit` folder to `.claude/skills/` for Claude Code, or to `.agents/skills/` for Codex, Cursor, Gemini CLI and Copilot.

### ChatGPT

**If your plan has skills** (Business, Enterprise, Healthcare and Edu, depending on your workspace):

1. Download [cenit-skill.zip](https://github.com/KevAyala/cenit/raw/main/downloads/cenit-skill.zip).
2. In the sidebar, open **Plugins** and go to the **Skills** tab.
3. Choose **Upload from your computer** and pick the file.

**On any other plan,** follow the steps below.

### Any other chat

1. Download these two files. Open each link and click the download button at the top right of the file:
   - [DESIGN.md](DESIGN.md): the rules
   - [cenit.css](css/cenit.css): the styles
2. Attach both to a new chat.
3. Paste this and change the last line:

```text
Design with the Cenit system. Follow the rules in DESIGN.md and use the classes in cenit.css.
Load the Sora font from Google Fonts. Pick one palette and one motif and use them throughout.
Give me a single HTML file with the CSS inside.

What I need: a landing page for a film festival, medusa palette.
```

4. Save the answer as `page.html` and open it in your browser.

If the result needs a specific component, also attach [components.md](docs/components.md), which has the HTML for each one.

### What to ask for

- **Name a palette:** `iris` (blue and ember), `medusa` (violet and pink), `selva` (green and ochre), `aqua` (aqua and coral), `cobalto` (cobalt and lime) or `grafito` (no color).
- **Name a motif:** `rings`, `eclipse`, `arches`, `mosaic`, `waves`, `orbits`, `grid` or `pillars`.
- **Say what leads the screen:** a photo, a big number or a shape.
- **Ask for the dark version** with "use the night theme".

### If it does not look like Cenit

- **The AI ignored the system:** say "Use the Cenit skill" in your message, or attach the files again.
- **The font looks wrong:** ask it to load Sora from Google Fonts.
- **It added shadows, boxes or gradients:** ask it to go through the "Do's and Don'ts" in DESIGN.md and fix what breaks them.
- **The colors do not change:** check that `data-palette` is on the main container.

## Use it in HTML

```html
<html lang="en" data-theme="paper">
<link rel="stylesheet" href="css/cenit.css">
<div class="cenit-page" data-palette="iris">
  <h1 class="cenit-display">Three plans and <b>no overlaps</b></h1>
  <button class="cenit-button">Book a seat</button>
</div>
```

- `data-theme`: `paper` (light), `night` (dark)
- `data-palette`: `iris`, `medusa`, `selva`, `aqua`, `cobalto`, `grafito`

## Use it in React

```bash
npm install github:KevAyala/cenit
```

```jsx
import { Scene, Button } from 'cenit';
import 'cenit/cenit.css';
```

## Files

| Path | What it is |
|---|---|
| `DESIGN.md` | Design rules for the AI |
| `downloads/cenit-skill.zip` | The skill, ready to upload |
| `skills/cenit/` | The same skill, unzipped |
| `docs/components.md` | HTML for every component |
| `css/`, `js/`, `fonts/` | Styles, React components and typeface |
| `tokens/` | Colors and sizes as JSON |
| `motifs/`, `icons/` | SVG graphics |
| `examples/index.html` | Catalog; opens with no install |

## License

[MIT](LICENSE). Sora: [OFL](fonts/OFL.txt). Photos: [credits](examples/photos/CREDITS.md).
