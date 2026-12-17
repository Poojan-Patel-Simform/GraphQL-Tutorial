// Lets Node import .graphql files as a default-exported string:
//   import typeDefs from "./type-def.graphql";
// Loaded with `--import ./loaders/graphql.mjs` (see package.json scripts).
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith(".graphql") || url.endsWith(".gql")) {
      const text = readFileSync(fileURLToPath(url), "utf8");
      return {
        format: "module",
        source: `export default ${JSON.stringify(text)};`,
        shortCircuit: true,
      };
    }
    return nextLoad(url, context);
  },
});
