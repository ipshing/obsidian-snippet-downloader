import { Plugin } from "obsidian";
import { valid, lt } from "semver";
import { DEFAULT_SETTINGS, SnippetDownloaderSettings } from "./settings";
import { SnippetDownloaderSettingsTab } from "./ui/SettingsTab";

export default class SnippetDownloader extends Plugin {
    settings!: SnippetDownloaderSettings;

    async onload() {
        // Load settings
        await this.loadSettings();
        // Check version
        await this.runVersionCheck();
        // Set up settings tab
        this.addSettingTab(new SnippetDownloaderSettingsTab(this.app, this));

        console.log("Snippet Downloader loaded");
    }

    onunload() {
        console.log("Snippet Downloader unloaded");
    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }
    async saveSettings() {
        await this.saveData(this.settings);
    }
    async updateSettings(settings: Partial<SnippetDownloaderSettings>) {
        Object.assign(this.settings, settings);
        await this.saveData(this.settings);
    }

    async runVersionCheck() {
        // Check previous version
        if (!valid(this.settings.version)) this.settings.version = "0.1.0";
        if (lt(this.settings.version, this.manifest.version)) {
            // Run updates here

            // Update version properties in settings
            this.settings.previousVersion = this.settings.version;
            this.settings.version = this.manifest.version;
            await this.saveSettings();
        }
    }
}
