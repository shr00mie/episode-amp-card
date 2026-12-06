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
```

Use any zone `media_player` on the amp; sibling zones are discovered by shared device id. Or list entities explicitly:

```yaml
type: custom:episode-amp-card
entities:
  - media_player.zone_1
  - media_player.zone_2
```

## Behavior

- Zone count, volume, sources, and output groups come from Home Assistant entity state.
- The power button is cosmetic: it mutes/unmutes the zone (`media_player.volume_mute`).
- Power and volume controls fire Home Assistant Companion haptics.
- Commanded volume/power/source/group stay on the strip until Home Assistant catches up.
- Narrow card containers wrap zones to two columns (below ~540px) without collapsing strip width.
- Zone labels use the amp zone name (not the device/model-prefixed friendly name).
- Group letters are limited to the amp’s zone count (capped at A–F).
- Volume faders sync across zones that share an amp output group.
- Joining an occupied group adopts that group’s source (`episode_rsp.set_output_group` / join).

## Sections layout

A full-width section still uses many card tracks (12 per view-column). This card requests `columns: full`. If it stays half-width, set card Layout → **full** or:

```yaml
grid_options:
  columns: full
  rows: auto
```

## Issues

Report bugs at https://github.com/shr00mie/episode-amp-card/issues.

## License

MIT
