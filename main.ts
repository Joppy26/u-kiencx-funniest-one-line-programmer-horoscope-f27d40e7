import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Mercury is in retrograde, but the stars say your real trouble is the 3 a.m. page from a service nobody on your team has ever heard of.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
