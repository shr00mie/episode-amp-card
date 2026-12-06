# Episode Amp Card

Lovelace custom card for **Episode Response (EA-RSP)** multi-zone DSP amplifiers. Companion to the [`episode_rsp`](https://github.com/shr00mie/episode_rsp) Home Assistant integration.

<img src="README-assets/preview.png" alt="Episode Amp Card preview" width="521" height="547" />

Lovelace type: `custom:episode-amp-card`

## Requirements

- Home Assistant **2026.11.0+** (built-in Marketplace)
- The **Episode Amplifier** (`episode_rsp`) integration installed, with zone `media_player` entities

## Install via Marketplace

<!--hide from marketplace:start-->
[![Open your Home Assistant instance and show the Marketplace repository.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=shr00mie&repository=episode-amp-card&category=plugin)

Or:
<!--hide from marketplace:end-->

1. Open **Settings → Marketplace**.
2. Choose **Add from link** and paste:

   `https://github.com/shr00mie/episode-amp-card`

3. Set the type to **Dashboard**, then download / install the latest release.
4. Reload the browser so the module resource loads.
5. Add a card on a dashboard:

```yaml
type: custom:episode-amp-card
entity: media_player.your_zone
grid_options:
  columns: full
  rows: auto
```

Visual editor supports title, a discovery entity, and an optional explicit entities list. YAML remains available for advanced edits.

Use any zone `media_player` on the amp; sibling zones are discovered by shared device id. Or list entities explicitly:

```yaml
type: custom:episode-amp-card
entities:
  - media_player.zone_1
  - media_player.zone_2
grid_options:
  columns: full
  rows: auto
```

## Behavior

- Zone count, volume, sources, and output groups come from Home Assistant entity state.
- The power button is cosmetic: it mutes/unmutes the zone (`media_player.volume_mute`).
- Power and volume controls fire Home Assistant Companion haptics.
- Commanded volume/power/source/group stay on the strip until Home Assistant catches up.
- Card chrome hugs the zones (does not stretch empty width to the section).
- Preferred layout caps at 4 zones per row (8→2×4, 6→2×3); narrower section cells collapse by half (8→4×2, 4→2×2).
- Zone labels use the amp zone name (not the device/model-prefixed friendly name).
- Group letters are limited to the amp’s zone count (capped at A–F).
- Volume faders sync across zones that share an amp output group.
- Joining an occupied group adopts that group’s source (`episode_rsp.set_output_group` / join).

## Sections layout (required)

**Required** on every card instance:

```yaml
grid_options:
  columns: full
  rows: auto
```

Without `columns: full`, the card often only spans half the section and stays wrapped. New cards get this from defaults; older cards may need Layout → **full**. The chassis still hugs the mixer; widen the section (column span) if you need a single 4-zone row.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md). Open a templated issue before non-trivial pull requests.

## Security

See [SECURITY.md](SECURITY.md) for private vulnerability reporting.

## Issues

Report bugs at https://github.com/shr00mie/episode-amp-card/issues.

## License

MIT
