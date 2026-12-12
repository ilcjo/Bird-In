import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageJsonPath = path.join(__dirname, "../package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

const versionData = {
  version: packageJson.version,
  buildTime: new Date().toISOString(),
};

const publicPath = path.join(__dirname, "../public");

if (!fs.existsSync(publicPath)) {
  fs.mkdirSync(publicPath, { recursive: true });
}

fs.writeFileSync(
  path.join(publicPath, "version.json"),
  JSON.stringify(versionData, null, 2)
);

console.log(`✅ Versión generada: ${packageJson.version}`);