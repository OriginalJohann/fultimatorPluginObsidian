/**
 * Settings tab (plan §10): folder + template paths, read-only plugin id.
 *
 * Uses the declarative `getSettingDefinitions()` API introduced in
 * Obsidian 1.13.0. `addSettingTab()` calls `tab.update()` which builds the
 * search index from these definitions; the imperative `display()` override is
 * deprecated and no longer used on 1.13+, so it must not be relied on here.
 * Each row renders imperatively via `render`, reusing the `Setting` building
 * blocks from the legacy implementation.
 *
 * IMPORTANT (Obsidian 1.13+): plugins must extend `PluginSettingTab`, not the
 * raw `SettingTab`. The base `SettingTab` runtime constructor is
 * `(app, setting)` and stores the settings modal on `this.setting`;
 * `SettingTab.update()` then calls `this.setting.refreshSearch()` and
 * `this.setting.refreshCurrentPage(this)`. `PluginSettingTab(app, plugin)`
 * resolves `this.setting` internally, and `Plugin.addSettingTab` is typed to
 * accept a `PluginSettingTab`. Extending the raw `SettingTab` with a bare
 * `super()` leaves `this.setting` undefined and crashes `addSettingTab()` with
 * "Cannot read properties of undefined (reading 'refreshSearch')".
 */
import { App, Setting, PluginSettingTab, SettingDefinitionItem } from "obsidian";
import FultimatorPlugin from "../main";

export class FultimatorSettingTab extends PluginSettingTab {
	constructor(app: App, private plugin: FultimatorPlugin) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const settings = this.plugin.settings;
		return [
			{
				name: "Plugin ID",
				desc: "Fest (fultimator-fork) – nicht editierbar.",
				render: (setting) => {
					setting.setName("Plugin ID").setDesc(
						"Fest (fultimator-fork) – nicht editierbar."
					);
				},
			},
			{
				name: "Bestiary-Ordner",
				desc: "Vault-Ordner, in den Statblock-Dateien abgelegt werden.",
				render: (setting) => {
					setting
						.setName("Bestiary-Ordner")
						.setDesc("Vault-Ordner, in den Statblock-Dateien abgelegt werden.")
						.addText((text) =>
							text
								.setValue(settings.adversaryFolder)
								.onChange(async (value) => {
									settings.adversaryFolder = value.trim();
									await this.plugin.saveSettings();
								})
						);
				},
			},
			{
				name: "Template-Pfad",
				desc: "Vault-Pfad der .obsidian/templates/Template-Datei.",
				render: (setting) => {
					setting
						.setName("Template-Pfad")
						.setDesc("Vault-Pfad der .obsidian/templates/Template-Datei.")
						.addText((text) =>
							text
								.setValue(settings.templatePath)
								.onChange(async (value) => {
									settings.templatePath = value.trim();
									await this.plugin.saveSettings();
								})
						);
				},
			},
		];
	}
}
