import { Plugin, WorkspaceLeaf } from "obsidian";
import { AdversarySettings, DEFAULT_SETTINGS } from "./plugin/settings";
import { FultimatorSettingTab } from "./plugin/setting-tab";
import { DesignerView, VIEW_TYPE_DESIGNER } from "./plugin/view";

export default class FultimatorPlugin extends Plugin {
	settings: AdversarySettings = DEFAULT_SETTINGS;

	async onload(): Promise<void> {
		await this.loadSettings();

		// Designer leaf view (T7); the Compendium view follows in T9.
		this.registerView(VIEW_TYPE_DESIGNER, (leaf) => new DesignerView(leaf, this));
		this.addSettingTab(new FultimatorSettingTab(this.app, this));

		// Ribbon button (left icon bar) to open the Designer. A bare
		// `registerView()` leaves the view undiscoverable without a manual
		// "Insert view" step, so we expose a dedicated ribbon icon.
		this.addRibbonIcon("swords", "Fultimator", () => this.openDesigner());
	}

	onunload(): void {
		// Views are removed by Obsidian when the plugin unloads.
	}

	/**
	 * Open (or focus) the Designer leaf view.
	 *
	 * If a `fultimator-designer` leaf is already open, focus it. Otherwise
	 * create a new leaf in the LEFT sidebar area (falling back to the right
	 * side if the left one is not available).
	 */
	private async openDesigner(): Promise<void> {
		const workspace = this.app.workspace;

		// Focus an existing designer leaf if there is one.
		const existing = workspace.getLeavesOfType(VIEW_TYPE_DESIGNER);
		if (existing.length > 0) {
			workspace.revealLeaf(existing[0]);
			return;
		}

		// Open a new leaf in the left sidebar; fall back to the right side if
		// the left area cannot be resolved.
		let leaf: WorkspaceLeaf | null = null;
		try {
			leaf = workspace.getLeftLeaf(false) ?? null;
		} catch {
			leaf = null;
		}
		if (!leaf) {
			leaf = await workspace.getRightLeaf(false);
		}
		if (leaf) {
			leaf.setViewState({ type: VIEW_TYPE_DESIGNER, active: true });
		}
	}

	private async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
