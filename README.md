# ICONS 4: Significant Immigrants

Audio play series from The Classical Theatre of Harlem with Venus Radio Theater.

Site: https://classicalharlem.github.io/icons4/

## Release schedule

Edit `schedule.json` to change when each episode goes public. The site rebuilds every morning at about 5 AM Eastern, and on every commit. Until an episode's release time, its audio is not on the public site and its page shows "Coming [date]".

To publish an episode early, set its date to the past and commit. To rebuild right away, open Actions, choose "Build and publish", then "Run workflow".

## Links

| What | URL |
|---|---|
| All episodes | https://classicalharlem.github.io/icons4/ |
| One episode (share link) | https://classicalharlem.github.io/icons4/ep/1/ through /ep/5/ |
| Embed, all episodes | https://classicalharlem.github.io/icons4/embed/ |
| Embed, one episode | https://classicalharlem.github.io/icons4/embed/?ep=1 through ?ep=5 |

Embed code for partners (one episode):

```html
<iframe src="https://classicalharlem.github.io/icons4/embed/?ep=1" width="100%" height="400" style="border:0;max-width:760px" title="ICONS 4 from The Classical Theatre of Harlem" loading="lazy"></iframe>
```

All five episodes: use `/embed/` and `height="1050"`.

## Tracking

Every page reports to the CTH Google Analytics property (G-E3E66WSSVF). Events per episode: `icons4_ep1_play`, `icons4_ep1_half`, `icons4_ep1_complete` (through ep5), plus totals `icons4_play`, `icons4_half`, `icons4_complete`. The `player_location` parameter says whether the play happened on this site or inside an embed, and on which site.

## Files

- `src/icons4-player.js`: the player
- `src/audio/`: audio (128 kbps AAC) and cover art. Files over 10 MB are stored in parts (`.part1`, `.part2`, ...) and joined during the build.
- `build.py`: builds the site from the schedule
- `.github/workflows/deploy.yml`: daily and on-commit build and publish
