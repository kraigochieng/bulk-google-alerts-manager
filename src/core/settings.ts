/** Settings that the app saves in local storage. Unknown saved keys are ignored. */
export interface Settings {
  readonly risksAccepted: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  risksAccepted: false,
};

/** Read saved settings. An unknown or invalid value becomes the default. */
export function parseSettings({ value }: { value: unknown }): Settings {
  if (typeof value !== "object" || value === null) return DEFAULT_SETTINGS;
  const record = value as Record<string, unknown>;
  return {
    risksAccepted: record.risksAccepted === true,
  };
}
