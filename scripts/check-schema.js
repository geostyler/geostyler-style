import { join } from 'path';
import { structuredPatch, formatPatch } from 'diff';

/**
 * Verifies that schema.json is in sync with the style definition.
 * Exits with a non-zero code if it has changed.
 */
const schemaFile = Bun.file(join(import.meta.dir, "..", "schema.json"));
const before = await schemaFile.json();

const proc = Bun.spawn(["bun", "run", "generate-schema"]);
await proc.exited;

const after = await schemaFile.json();

const patch = structuredPatch(
    "schema.json",
    "schema.json",
    JSON.stringify(before, null, 2),
    JSON.stringify(after, null, 2),
    "checked-in",
    "regenerated"
);

if (patch.hunks.length > 0) {
    console.error('"schema.json" is not in sync with the style definition. Please regenerate the schema with "npm run generate-schema".');
    console.error(formatPatch(patch));
    process.exit(1);
} else {
    console.info('"schema.json" is in sync with style definition.')
    process.exit(0);
}
