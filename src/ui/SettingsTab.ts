import { App, PluginSettingTab } from "obsidian";
import SnippetDownloader from "../main";

export class SnippetDownloaderSettingsTab extends PluginSettingTab {
    plugin: SnippetDownloader;

    constructor(app: App, plugin: SnippetDownloader) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;

        containerEl.empty();
    }
}
