export interface SnippetDownloaderSettings {
    version: string;
    previousVersion: string;
}

export const DEFAULT_SETTINGS: SnippetDownloaderSettings = {
    version: "",
    previousVersion: "",
};
