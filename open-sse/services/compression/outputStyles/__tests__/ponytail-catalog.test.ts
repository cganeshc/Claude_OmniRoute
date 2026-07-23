/**
 * Tests for the ponytail output style — lazy senior dev prompt injection.
 *
 * Verifies:
 *   - Ponytail is registered with lite/full/ultra levels
 *   - i18n maps exist for pt-BR, vi, ja, id
 *   - Each level contains the SHARED_BOUNDARIES suffix
 *   - Each level contains the core YAGNI/rung-check concept
 */

import { describe, it, expect } from "vitest";
import { OUTPUT_STYLE_CATALOG } from "../catalog";

const PONY = OUTPUT_STYLE_CATALOG["ponytail"];

describe("ponytail output style", () => {
  it("is registered in the catalog with lite/full/ultra levels", () => {
    expect(PONY).toBeDefined();
    expect(PONY.id).toBe("ponytail");
    expect(PONY.label).toContain("Ponytail");
    expect(typeof PONY.levels.lite).toBe("string");
    expect(typeof PONY.levels.full).toBe("string");
    expect(typeof PONY.levels.ultra).toBe("string");
  });

  it("every level ends with the shared boundaries suffix", () => {
    const shared = "Code blocks, file paths";
    expect(PONY.levels.lite).toContain(shared);
    expect(PONY.levels.full).toContain(shared);
    expect(PONY.levels.ultra).toContain(shared);
  });

  it("the full level contains the YAGNI ladder", () => {
    expect(PONY.levels.full).toMatch(/\bYAGNI\b/);
    expect(PONY.levels.full).toMatch(/Grep every caller/);
    expect(PONY.levels.full).toMatch(/root cause/);
  });

  it("has i18n maps for pt-BR, vi, ja, id", () => {
    expect(PONY.i18n).toBeDefined();
    expect(PONY.i18n["pt-BR"]).toBeDefined();
    expect(PONY.i18n["vi"]).toBeDefined();
    expect(PONY.i18n["ja"]).toBeDefined();
    expect(PONY.i18n["id"]).toBeDefined();
  });

  it("each i18n entry has all three intensity levels", () => {
    for (const [lang, levels] of Object.entries(PONY.i18n ?? {})) {
      (expect(typeof levels.lite).toBe("string"), `${lang}.lite must be a string`);
      (expect(typeof levels.full).toBe("string"), `${lang}.full must be a string`);
      (expect(typeof levels.ultra).toBe("string"), `${lang}.ultra must be a string`);
    }
  });

  it("each i18n level ends with shared boundaries", () => {
    const shared = "Code blocks";
    for (const [lang, levels] of Object.entries(PONY.i18n ?? {})) {
      (expect(levels.full).toContain(shared), `${lang}.full should contain shared boundaries`);
    }
  });

  it("vi (Vietnamese) level contains the core YAGNI concept", () => {
    const vi = PONY.i18n?.["vi"];
    expect(vi?.full).toMatch(/YAGNI|yagni/);
    expect(vi?.full).toMatch(/căn nguyên|triệu chứng/);
  });

  it("ja (Japanese) level contains the core YAGNI concept", () => {
    const ja = PONY.i18n?.["ja"];
    expect(ja?.full).toMatch(/YAGNI|yagni/);
    expect(ja?.full).toMatch(/grep|グレップ/);
  });
});
