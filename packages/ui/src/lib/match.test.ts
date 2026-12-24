import { expect, it } from "vitest"
import { matchesQuery, normalizeText } from "./match"

it("ignores case, accents, Arabic short vowels and letter variants", () => {
  expect(normalizeText("Café")).toBe("cafe")
  expect(matchesQuery("مدرسة", "مَدْرَسَة")).toBe(true)
  expect(matchesQuery("احمد", "أحمد")).toBe(true)
  expect(matchesQuery("dia log", "Alert Dialog")).toBe(true)
  expect(matchesQuery("zzz", "Dialog", ["modal"])).toBe(false)
  expect(matchesQuery("modal", "Dialog", ["modal"])).toBe(true)
})
