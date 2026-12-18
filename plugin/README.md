# Fultimator – Obsidian-Plugin

Natives Obsidian-Plugin für **Fabula Ultima**: Adversary-Designer und (später)
Compendium, gespeichert als Markdown-Statblock-Dateien im Vault.

- Plugin-ID: `fultimator`
- View-Type: `fultimator-designer` (Leaf-View „Fultimator", Icon 🗡️ `swords`)
- Datenformat: Markdown mit Frontmatter + ```` ```statblock ````-Block
- Marker für Plugin-Dateien: `generator: fultimator`

---

Prerequisites, build, vault installation, settings and Designer usage moved to
the User Handbook: `HANDBOOK.html` in der Workspace-Root (`../../HANDBOOK.html`).

## 6. Erwartetes Ergebnis (Beispiel)

Nach **New → ausfüllen → Save** liegt im Bestiary-Ordner eine Datei der Form:

````markdown
---
statblock: inline
tags:
  - NPCs
  - homebrew
cssclasses:
  - Folder-6
generator: fultimator
sp_costs:
  - name: "Berserk"
    spCost: 2
sp_pool: 12
---

```statblock
layout: Fabula Ultima NPC
name: "Name of the Creature"
level: 1
species: "Hobgoblin"
DEX: 3
INS: 2
MIG: 5
WLP: 4
HP: 12
MP: 4
DEF: 3
MDEF: 1
air: RS
earth: VU
attacks-m:
  - name: "Melee attack"
    desc: "**[MIG + 2] ~ [2d6+1] physical** damage"
```
````

---

## 7. Troubleshooting

| Symptom | Lösung |
|---------|--------|
| Plugin erscheint nicht in der Liste | Ordner muss exakt `fultimator` heißen und `manifest.json` enthalten. Obsidian neu starten. |
| `Cannot read properties of undefined (reading 'refreshSearch')` beim Aktivieren (Obsidian 1.13+) | Settings-Tab muss `PluginSettingTab` (nicht rohe `SettingTab`) erben: `PluginSettingTab(app, plugin)` löst `this.setting` intern auf; eine rohe `SettingTab` mit `super()` lässt sie `undefined`, und `update()` crasht. Fix in `setting-tab.ts`: `extends PluginSettingTab` + `super(app, plugin)`. Neu bauen + Obsidian-Reload. |
| „Template not found" | Template-Pfad in den Settings prüfen; Datei muss existieren und eine ```` ```statblock ````-Sektion haben. |
| View „Fultimator" nicht sichtbar | Auf den **Fultimator-Button in der linken Ribbon-Spalte** klicken (öffnet die View im Sidebar-Bereich). Falls der Button fehlt: Plugin neu laden. |
| Änderungen nach Build nicht sichtbar | Obsidian neu laden (oder Plugin kurz deaktivieren/aktivieren). Bei Symlink + `npm run dev` reicht ein Reload. |
| Für ein finales Bundle | Immer `npm run build` statt `npm run dev` nutzen. |

---

## 8. Repo-Layout

```
plugin/
├── main.js              # Build-Output (Obsidian-Entry)
├── main.css             # Build-Output (Svelte-Styles)
├── manifest.json
├── versions.json
├── styles.css           # Plugin-Base-CSS
├── esbuild.config.mjs
├── tsconfig.json
├── vitest.config.ts
├── src/
│   ├── main.ts          # Plugin-Entry
│   ├── core/            # headless: model, parse, serialize, sp, template, import-npc, filename
│   ├── plugin/          # settings, setting-tab, view
│   └── ui/designer/     # Svelte: Designer, Affinities, SpPanel
└── test/
    ├── core.test.ts
    ├── import.test.ts
    └── fixtures/template.md
```