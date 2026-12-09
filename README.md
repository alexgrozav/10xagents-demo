# 10xAgents demo

A public demo repository for the [10xAgents](https://10xagents.dev) guide. A squad of AI agents, set up with the guide, works on it through Multica, one request at a time, so you can see what a request leaves behind: the branch, the pull request and the checks.

## The page

Open `index.html` in a browser to see the site. It's a single page with no build step.

## The check

With Node 24, run this from the repository's root:

```bash
node --test
```

It runs `test/index.test.mjs`, which fails if the page's title or heading is no longer "10xAgents demo".
