# Fultimator – Obsidian-Plugin

Natives Obsidian-Plugin für **Fabula Ultima**: Adversary-Designer und (später)
Compendium, gespeichert als Markdown-Statblock-Dateien im Vault.

- Plugin-ID: `fultimator`
- View-Type: `fultimator-designer` (Leaf-View „Fultimator", Icon 🗡️ `swords`)
- Datenformat: Markdown mit Frontmatter + ```` ```statblock ````-Block
- Marker für Plugin-Dateien: `generator: fultimator`

---

## 1. Voraussetzungen

- **Node.js 18+** und **npm**
- **Obsidian** (Desktop) mit einem Test-Vault

---

## 2. Build

```bash
cd plugin
npm install
npm run build     # Typprüfung (tsc -noEmit) + Production-Build → main.js
```

`npm run build` erzeugt `main.js` (und die Svelte-CSS-Datei `main.css`) in der
Plugin-Root. Für Entwicklung mit Live-Reload:

```bash
npm run dev       # Watch-Modus, baut bei jeder Änderung neu
```

Tests (27, Core + Import):

```bash
npm test
```

---

## 3. In den Test-Vault installieren

Obsidian lädt ein Plugin aus `<Vault>/.obsidian/plugins/<plugin-id>/`.
Erstelle hier ein Verzeichnis mit exakt dem Namen **`fultimator`** undlege die
Builddateien hinein.

### Empfohlen: Symlink (Entwicklung)

Ein Symlink zeigt auf das Build-Verzeichnis – bei `npm run dev` wird `main.js`
live überschrieben und Obsidian übernimmt die Änderung nach einem Reload.

```bash
# Pfad zu deinem Vault einsetzen, z. B. ~/Vault
VAULT="$HOME/MeinVault"
mkdir -p "$VAULT/.obsidian/plugins"
ln -s /Data/ai/fultimator_plugin/plugin "$VAULT/.obsidian/plugins/fultimator"
```

### Alternative: Dateien kopieren

```bash
VAULT="$HOME/MeinVault"
mkdir -p "$VAULT/.obsidian/plugins/fultimator"
cp main.js manifest.json styles.css main.css versions.json \
   "$VAULT/.obsidian/plugins/fultimator/"
```

> Obsidian nutzt `manifest.json` (Pflicht), `main.js` (Pflicht) und lädt
> `styles.css` automatisch als Plugin-CSS. `main.css` enthält die Svelte-Styles
> (werden zusätzlich injiziert). `versions.json` ist optional.

### Plugin aktivieren

1. Obsidian (neu) starten.
2. **Einstellungen → Community-Plugins** → „Bridged plugins" aktivieren
   (falls deaktiviert).
3. Unter **Community-Plugins** den Eintrag **Fultimator** aktivieren.

---

## 4. Konfiguration

**Einstellungen → Fultimator**:

| Feld | Bedeutung | Default |
|------|-----------|---------|
| **Bestiary-Ordner** | Vault-Ordner, in den Statblock-Dateien geschrieben werden | `6. Bestiary` |
| **Template-Pfad** | Vault-Pfad der Statblock-Template-Datei (Single Source of Truth für das Format) | `7. Blue/1. Basics/Templates/add new Fantasy Statblock Monster.md` |

- **Bestiary-Ordner:** muss vor dem ersten Speichern im Vault existieren oder
  wird beim Speichern automatisch angelegt.
- **Template-Pfad:** die Datei muss eine ```` ```statblock ````-Sektion
  enthalten. Ein Beispiel liegt unter [`test/fixtures/template.md`](test/fixtures/template.md).

---

## 5. Designer öffnen

Klicke auf den **Fultimator-Button** in der linken Ribbon-Spalte (Icon-Spalte,
🗡️ `swords`). Der Button öffnet die Designer-View:

- **Neu:** Im linken Sidebar-Bereich wird die View geöffnet.
- **Schon offen:** Das bestehende Fenster wird fokussiert.

> Fallback: Falls der linke Sidebar-Bereich nicht verfügbar ist, öffnet der
> Button die View im rechten Sidebar-Bereich.

### Designer nutzen

- **New** – leere Adversary anlegen
- **Open** – Dateipicker über die Statblock-Dateien im Bestiary-Ordner
- **Save** – als `.md` schreiben (Frontmatter + `sp_costs` + `sp_pool` +
  ```` ```statblock ````). `sp_pool` wird beim Speichern neu berechnet.
- **Duplicate** – kopiert mit automatisch eindeutigem Dateinamen
- **SP-Panel** – Pool, Verbrauch, Over-Budget-Warnung, abgeleitete
  HP/MP/DEF/MDEF/Initiative
- **Affinities, Attacks, Spells, Skills, Rules** – Listen mit Detail-Maps

Gespeicherte Dateien erkennen: Frontmatter-Zeile `generator: fultimator`.
Diese Dateien werden vom Plugin in-place bearbeitet; fremde Dateien ohne
Marker werden nie überschrieben.

---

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