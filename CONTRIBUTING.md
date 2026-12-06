# Contributing to Episode Amp Card

Thanks for helping improve the Lovelace card for Episode EA-RSP amplifiers.

## Issues first

1. Search [existing issues](https://github.com/shr00mie/episode-amp-card/issues) (open and closed).
2. Open an issue with the **Bug report** or **Feature request** template before non-trivial code changes.
3. Keep “how do I…?” dashboard questions on the [Home Assistant Community](https://community.home-assistant.io/) unless they reveal a card bug.

Include a minimal YAML snippet and browser console errors when reporting UI bugs. Confirm the companion [`episode_rsp`](https://github.com/shr00mie/episode_rsp) integration is installed and working first.

## Pull requests

Pull requests are welcome after an issue is agreed (docs/typo fixes can skip that).

- Link the related issue.
- Keep changes focused.
- This public repository ships the built Marketplace plugin (`dist/episode-amp-card.js`). Source development happens in a private monorepo and is synced here; public PRs are reviewed and ported by the maintainer.

## Related repositories

- Integration: [episode_rsp](https://github.com/shr00mie/episode_rsp)
- Protocol library: [aioepisode](https://github.com/shr00mie/aioepisode)
