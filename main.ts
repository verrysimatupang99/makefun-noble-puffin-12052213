import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "I let an AI pick my dinner date";
const reveal = "someone exactly like me";
const turn = "By dessert, I needed a nap";
const recognition = "Three breakups finally made sense";
const joke = `${setup}: ${reveal}. ${turn}. ${recognition}.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
