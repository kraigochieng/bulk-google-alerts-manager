import { describe, expect, it } from "vitest";

import { DEFAULT_ALERT_OPTIONS } from "src/core/alert-options";
import { DEFAULT_SETTINGS, parseSettings } from "src/core/settings";

describe("parseSettings", () => {
  it("returns defaults for unknown input", () => {
    expect(parseSettings({ value: null })).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings({ value: "x" })).toEqual(DEFAULT_SETTINGS);
  });

  it("keeps valid saved values", () => {
    const saved = { ...DEFAULT_SETTINGS, risksAccepted: true };
    expect(parseSettings({ value: saved })).toEqual(saved);
  });

  it("ignores old wait keys from earlier versions", () => {
    const parsed = parseSettings({ value: { risksAccepted: true, minimumDelaySeconds: 500, maximumDelaySeconds: 1 } });
    expect(parsed).toEqual({ ...DEFAULT_SETTINGS, risksAccepted: true });
  });

  it("ignores the saved default options of earlier versions", () => {
    const parsed = parseSettings({ value: { risksAccepted: true, defaults: { ...DEFAULT_ALERT_OPTIONS, howOften: "weekly" } } });
    expect(parsed).toEqual({ risksAccepted: true });
  });

  it("accepts the risk flag only when it is true", () => {
    expect(parseSettings({ value: { risksAccepted: "yes" } }).risksAccepted).toBe(false);
  });
});
