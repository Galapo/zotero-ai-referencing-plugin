export interface AIReferencingPreferences {
  maxItemsToProcess: number;

  replaceTitle: boolean;

  replaceAuthor: boolean;

  replaceSeriesTitle: boolean;

  replaceURL: boolean;

  replaceDate: boolean;

  replaceItemType: boolean;

  createPromptNotes: boolean;

  overwritePromptNotes: boolean;

  skipInvalidSnapshots: boolean;
}

const PREF_BRANCH = "extensions.zotero-ai-referencing-plugin.";

export const DEFAULT_PREFERENCES: AIReferencingPreferences = {
  maxItemsToProcess: 100,

  replaceTitle: true,

  replaceAuthor: true,

  replaceSeriesTitle: true,

  replaceURL: true,

  replaceDate: true,

  replaceItemType: true,

  createPromptNotes: true,

  overwritePromptNotes: true,

  skipInvalidSnapshots: true,
};

export function getPreferences(): AIReferencingPreferences {
  return {
    maxItemsToProcess: getNumberPreference(
      "maxItemsToProcess",
      DEFAULT_PREFERENCES.maxItemsToProcess,
    ),

    replaceTitle: getBooleanPreference(
      "replaceTitle",
      DEFAULT_PREFERENCES.replaceTitle,
    ),

    replaceAuthor: getBooleanPreference(
      "replaceAuthor",
      DEFAULT_PREFERENCES.replaceAuthor,
    ),

    replaceSeriesTitle: getBooleanPreference(
      "replaceSeriesTitle",
      DEFAULT_PREFERENCES.replaceSeriesTitle,
    ),

    replaceURL: getBooleanPreference(
      "replaceURL",
      DEFAULT_PREFERENCES.replaceURL,
    ),

    replaceDate: getBooleanPreference(
      "replaceDate",
      DEFAULT_PREFERENCES.replaceDate,
    ),

    replaceItemType: getBooleanPreference(
      "replaceItemType",
      DEFAULT_PREFERENCES.replaceItemType,
    ),

    createPromptNotes: getBooleanPreference(
      "createPromptNotes",
      DEFAULT_PREFERENCES.createPromptNotes,
    ),

    overwritePromptNotes: getBooleanPreference(
      "overwritePromptNotes",
      DEFAULT_PREFERENCES.overwritePromptNotes,
    ),

    skipInvalidSnapshots: getBooleanPreference(
      "skipInvalidSnapshots",
      DEFAULT_PREFERENCES.skipInvalidSnapshots,
    ),
  };
}

function getBooleanPreference(key: string, fallback: boolean): boolean {
  try {
    return Boolean(Zotero.Prefs.get(PREF_BRANCH + key, true));
  } catch {
    return fallback;
  }
}

function getNumberPreference(key: string, fallback: number): number {
  try {
    return Number(Zotero.Prefs.get(PREF_BRANCH + key, true));
  } catch {
    return fallback;
  }
}
