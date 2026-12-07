// commit-and-tag-version updater: keeps server.json (MCP registry) in sync with package.json.
module.exports.readVersion = (contents) => JSON.parse(contents).version;

module.exports.writeVersion = (contents, version) => {
  const json = JSON.parse(contents);
  json.version = version;
  for (const pkg of json.packages ?? []) pkg.version = version;
  return JSON.stringify(json, null, 2) + "\n";
};
