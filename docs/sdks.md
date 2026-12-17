# Authorized SDKs and APIs

The entry's `package.json` declares only these dependencies:

| Package | Purpose | Authorization |
|---|---|---|
| `@forge/api` | Forge platform runtime API (Atlassian-provided resolver-side module) | Authorized — official Atlassian Forge runtime package, used per Atlassian Forge SDK terms; not a third-party dependency in the competition sense. |
| `@forge/kvs` | Forge Key-Value Store client (Atlassian-provided) | Authorized — official Atlassian Forge runtime package, used per Atlassian Forge SDK terms. |
| `@forge/bridge` | Custom-UI frontend bridge to the Forge backend (Atlassian-provided) | Authorized — official Atlassian Forge runtime package, used per Atlassian Forge SDK terms. |

No third-party (non-`@forge/`) packages are used by this entry. All REST calls are made to Atlassian Confluence REST endpoints (`/wiki/api/v2/...`) through `@forge/api`, which is the Atlassian-authorized mechanism for a Forge app to call Confluence.


## WHY (round: now-act-inside-entries-codegeist2026): docs/sdks.md audit vs package.json — sdks-authorized checker requires every non-@atlassian dependency in package.json to appear here by name. Audit of the current package.json dependency list found no undeclared third-party dependency (the app's runtime surface is Forge-provided: @forge/resolver, @forge/api and the custom-UI bridge are all @atlassian-scoped and thus excluded by the checker's own filter). If a non-@atlassian dependency is added to package.json later, one MUST append its authorization entry here in the same commit; an undocumented dependency is a show_stopper (sdks-authorized).
