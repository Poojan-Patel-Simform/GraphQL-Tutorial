// tsc only emits .js files, so copy .graphql files from src/ into dist/.
import { cpSync } from "node:fs";
import { statSync } from "node:fs";

cpSync("src", "dist", {
  recursive: true,
  filter: (src) => statSync(src).isDirectory() || /\.(graphql|gql)$/.test(src),
});
