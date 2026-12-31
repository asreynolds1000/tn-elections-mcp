import { configDefaults, defineConfig } from "vitest/config";

// Vitest 4 no longer skips dist/, where the build leaves compiled copies of the tests.
export default defineConfig({
  test: { exclude: [...configDefaults.exclude, "dist/**"] },
});
