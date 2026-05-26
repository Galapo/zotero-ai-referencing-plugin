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
