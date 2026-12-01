const {
  withDangerousMod,
  withProjectBuildGradle,
} = require("expo/config-plugins");

const fs = require("fs");
const path = require("path");

const MAPPLS_REPOSITORY = "https://maven.mappls.com/repository/mappls/";

function withMapplsRepository(config) {
  return withProjectBuildGradle(config, (config) => {
    let contents = config.modResults.contents;

    if (!contents.includes(MAPPLS_REPOSITORY)) {
      const jitpackRepository = "maven { url 'https://www.jitpack.io' }";

      if (!contents.includes(jitpackRepository)) {
        throw new Error(
          "Could not find the expected allprojects repository block.",
        );
      }

      contents = contents.replace(
        jitpackRepository,
        `${jitpackRepository}\n    maven { url '${MAPPLS_REPOSITORY}' }`,
      );
    }

    config.modResults.contents = contents;
    return config;
  });
}

function withMapplsAuthFiles(config) {
  return withDangerousMod(config, [
    "android",
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const sourceDir = path.join(projectRoot, "config", "mappls");
      const targetDir = path.join(config.modRequest.platformProjectRoot, "app");

      const files = fs
        .readdirSync(sourceDir)
        .filter((file) => file.endsWith(".a.conf") || file.endsWith(".a.olf"));

      if (files.length !== 2) {
        throw new Error(
          `Expected 2 Mappls authentication files, found ${files.length}.`,
        );
      }

      fs.mkdirSync(targetDir, { recursive: true });

      for (const file of files) {
        fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file));
      }

      return config;
    },
  ]);
}

module.exports = function withMapplsAndroid(config) {
  config = withMapplsRepository(config);
  config = withMapplsAuthFiles(config);

  return config;
};
