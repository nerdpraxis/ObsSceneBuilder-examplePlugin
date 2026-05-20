# AIKA Example Widget Plugin

Reference plugin repo for **My Widgets** import in the AIKA Scene Builder.

**Repository:** [github.com/nerdpraxis/ObsSceneBuilder-examplePlugin](https://github.com/nerdpraxis/ObsSceneBuilder-examplePlugin)

## Quick test (no build step)

1. Open the AIKA Scene Builder → **My Widgets**.
2. **GitHub** tab → paste `https://github.com/nerdpraxis/ObsSceneBuilder-examplePlugin`
4. Click **Import from URL** or **Save repo & sync**.
5. Find widgets under palette category **Example** (or **My Widgets**).

You can also upload `dist/demo_hello.js` directly on the **Upload .js** tab.

## Repo layout

```
example-widget-plugin/
├── aika-widgets.json      # Manifest (required for repo import)
├── dist/
│   ├── demo_hello.js      # Pre-built IIFE bundles
│   └── demo_clock.js
├── src/                   # Optional React reference (see docs/CUSTOM_WIDGETS.md)
└── README.md
```

## Manifest (`aika-widgets.json`)

Each entry needs:

| Field | Purpose |
|-------|---------|
| `id` | Stable id inside the manifest (used for dedup on sync) |
| `name` | Label in the builder palette |
| `w`, `h` | Default layer size in pixels |
| `mountId` | Key on `window.AikaWidgets[mountId]` after the bundle runs |
| `bundle` | Path to `.js` file relative to repo root |
| `cfg` | Config field definitions (same shape as built-in widgets) |

## Bundle contract

Every `dist/*.js` file must register:

```javascript
window.AikaWidgets = window.AikaWidgets || {};
window.AikaWidgets.my_widget_id = {
  mount: function (el, config) { /* render into el */ },
  update: function (el, newConfig) { /* optional: merge + re-render */ },
};
```

- `config` is always `Record<string, string>` (all values are strings).
- Store merged config on `el.__aikaConfig` if you implement `update`.
- Bundles run in the browser only — **nothing is uploaded to AIKA servers**.

## Building React widgets (production)

For React-based widgets that match official AIKA widgets, build IIFE bundles with Vite using the same pattern as `scripts/build-widget-bundles.mjs` in the dashboard repo. See **[docs/CUSTOM_WIDGETS.md](../docs/CUSTOM_WIDGETS.md)** for the full guide.

Vanilla JS (like the demos here) is fine for overlays and simple widgets.

## Publishing checklist

- [ ] Repo is **public** (private repos cannot be fetched from the browser).
- [ ] `aika-widgets.json` is at the path you configure in **My Widgets** (default: repo root).
- [ ] Every `bundle` path resolves on `raw.githubusercontent.com`.
- [ ] Each bundle registers `window.AikaWidgets[mountId]` with a `mount` function.
- [ ] After changing `dist/*.js`, click **Sync** on your saved repo in the builder.

## Further reading

- [CUSTOM_WIDGETS.md](../docs/CUSTOM_WIDGETS.md) — full human guide
- [CUSTOM_WIDGETS_AI_TODO.md](../docs/CUSTOM_WIDGETS_AI_TODO.md) — step list for AI agents
- [WIDGET_GUIDE.md](../docs/WIDGET_GUIDE.md) — official in-repo widget development
