# 10xAgents demo

A public demo repository for the [10xAgents](https://10xagents.dev) guide. A squad of AI agents, set up with the guide, works on it through Multica, one request at a time, so you can see what a request leaves behind: the branch, the pull request and the checks.

## Open the page

The site is one file, `index.html`, with no build step and no server. Open it in any browser, for example by double-clicking it.

## Run the check

The check needs Node 24 and nothing to install. From the repository's root, run:

```bash
node --test
```

It fails if the page's title or its heading is no longer "10xAgents demo".
