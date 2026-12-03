import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning — I burned December's API budget overnight spawning subagents to debate a variable name. We're offline till January.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
