// Typed Zotero preference definitions

declare namespace _ZoteroTypes {
  interface Prefs {
    PluginPrefsMap: {
      "extensions.zotero-ai-referencing-plugin.replaceTitle": boolean;

      "extensions.zotero-ai-referencing-plugin.replaceAuthor": boolean;

      "extensions.zotero-ai-referencing-plugin.replaceSeriesTitle": boolean;

      "extensions.zotero-ai-referencing-plugin.replaceURL": boolean;

      "extensions.zotero-ai-referencing-plugin.replaceDate": boolean;

      "extensions.zotero-ai-referencing-plugin.replaceItemType": boolean;

      "extensions.zotero-ai-referencing-plugin.createPromptNotes": boolean;

      "extensions.zotero-ai-referencing-plugin.overwritePromptNotes": boolean;

      "extensions.zotero-ai-referencing-plugin.skipInvalidSnapshots": boolean;

      "extensions.zotero-ai-referencing-plugin.maxItemsToProcess": number;
    };
  }
}
