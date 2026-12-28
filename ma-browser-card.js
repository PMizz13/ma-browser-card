/**
 * Music Assistant Media Hub  v3.14.0
 * A full-featured Music Assistant media browser and player card for Home Assistant
 * GitHub: https://github.com/PMizz13/ma-browser-card
 *
 * Installation:
 *   1. Copy ma-browser-card.js to /config/www/ma-browser-card.js
 *   2. HA → Settings → Dashboards → Resources → Add Resource
 *      URL: /local/ma-browser-card.js  |  Type: JavaScript Module
 *   3. Add the card to your dashboard using the config below
 *
 * ── FULL CONFIG REFERENCE ──────────────────────────────────────────────
 *
 *   type: custom:ma-browser-card
 *
 *   # Required
 *   config_entry_id: 01JXXX...
 *   #   Settings \u2192 Devices & Services \u2192 Music Assistant integration \u2192
 *   #   click the \u22EE (three-dot) menu \u2192 Copy entry ID
 *   ma_url: http://192.168.1.x:8095
 *   ma_addon_slug: d5369777_music_assistant  # optional: route via HA ingress
 *
 *   # Recommended
 *   ma_token: eyJ...                # enables Recently Played / Recently Added,
 *                                   # Browse, Queue tab / view (click a row to jump to
 *                                   # that track) and Add/Remove favourites
 *
 *   # Layout
 *   height: 580
 *   sidebar_position: left          # left | top
 *   sidebar_width: 195
 *   player_position: bottom         # bottom | top
 *   show_title: true
 *   tile_size: 105                  # artwork size in px (scales grids + track thumbs)
 *
 *   # Appearance
 *   theme: auto                     # auto | dark | light | retro
 *   font_size: 13                   # base text size in px (8-28, default 13); all card text
 *                                   #   scales proportionally with it
 *   title: Music
 *   subtitle: Music Assistant
 *   icon: mdi:music
 *   custom_colors:                  # optional — overrides the theme's palette
 *     accent: "#e5a00d"             #   highlights, play button, active states
 *     background: "#111113"        #   outer card background
 *     surface: "#222228"           #   sidebar, artwork placeholders, controls
 *     elevated: "#2e2e38"          #   hover/active backgrounds
 *     text: "#f0f0f5"              #   primary text
 *     text_nav: "#9898aa"    #   nav button colours
 *     other_text: "#55555f"        # other/tertiary text
 *     border: "#ffffff12"          # borders and dividers
 *
 *   # Behaviour
 *   click_action: play              # play | enqueue | browse
 *                                    #   browse: albums/playlists open their track list instead
 *                                    #   of playing immediately (artists already do this).
 *                                    #   Right-click / long-press always shows the full menu,
 *                                    #   which also includes "Browse tracks" for albums and
 *                                    #   playlists regardless of this setting. With ma_token set
 *                                    #   it also offers "Add to favourites" / "Remove from
 *                                    #   favourites" (whichever applies) for items MA can favourite.
 *   artist_album_sort: off          # album order on an artist page: off (as returned by MA, default)
 *                                   #   | year_desc (newest first) | year_asc (oldest first) | alpha (A-Z)
 *   favourites_sort: alpha          # order of favourite playlists, albums, artists, tracks and radio:
 *                                   #   alpha (A-Z, default) | last_played | most_played | least_played
 *                                   #   (play counts as recorded by MA; never-played items are kept)
 *
 *   # Optional content types (off by default)
 *   show_podcasts: false
 *   show_audiobooks: false
 *
 *   # Radio: true (default) shows only favourited stations on the home page and Radio tab.
 *   # Set false to show every station in your MA library instead.
 *   radio_favourites_only: true
 *
 *   # Optional: Music Assistant username whose favourites/library the HA get_library action
 *   # should use (MA keeps favourites per user). Leave out to use the integration's default user.
 *   ma_username: yourname
 *
 *   # Home screen sections (0 = hide)
 *   home_sections:
 *     favourite_playlists: 0
 *     favourite_albums: 0
 *     favourite_artists: 0
 *     favourite_tracks: 0
 *     radio: 50
 *     recently_played: 20
 *     recently_added: 20
 *     discover: 20
 *     continue_podcasts: 10     # requires show_podcasts + ma_token \u2014 checks this many
 *                               # favourited podcasts for their next unfinished episode
 *     continue_audiobooks: 10   # requires show_audiobooks + ma_token
 *
 *   # Order sections appear in on the home screen (top to bottom).
 *   # Omit to use the default order shown here.
 *   home_order:
 *     - continue_podcasts
 *     - continue_audiobooks
 *     - favourite_playlists
 *     - favourite_albums
 *     - favourite_artists
 *     - favourite_tracks
 *     - radio
 *     - recently_played
 *     - recently_added
 *     - discover
 *
 *   # Order sections appear in on the search results screen.
 *   # Omit to use the default order shown here.
 *   search_order:
 *     - albums
 *     - artists
 *     - tracks
 *     - playlists
 *     - podcasts
 *     - audiobooks
 *     - radio
 *
 *   # Lazy loading (optional)
 *   page_size: 48                   # items fetched/rendered per batch while scrolling
 *                                   #   (10-500, default 48). Applies to library views,
 *                                   #   artist albums, and album/playlist/podcast tracks
 *
 *   # Players (optional — omit to auto-detect)
 *   players:
 *     - media_player.kitchen
 *     - media_player.living_room
 *
 *   # Player selection
 *   auto_follow: true               # select a currently playing player automatically
 *                                   #   (several playing -> first in the list; a player in
 *                                   #   this device's area wins if use_app_area is on)
 *   manual_hold_minutes: 5          # how long a manual pick overrides auto_follow
 *                                   #   (0 = until the page is reloaded)
 *   use_app_area: true              # when nothing is playing, select the first player in
 *                                   #   the same area as the device running this card
 *   default_player: media_player.x  # optional: used when nothing is playing and no area
 *                                   #   player applies (otherwise the top of the list)
 *   area: kitchen                   # optional override for the detected area (area name or
 *                                   #   ID). Also read from ?area=kitchen in the URL, or
 *                                   #   detected via Browser Mod's browser ID.
 *   show_all_playing_players: true  # strip above the player bar listing everything playing
 *                                   #   (sync groups shown once)
 *
 * ───────────────────────────────────────────────────────────────────────
 */

const CSS = `
  :host { display: block; --r-sm: 4px; --r-md: 7px; --r-lg: 10px; --ctl-h: 34px; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .card {
    --gold: #e5a00d; --gold-bg: rgba(229,160,13,0.13); --gold-border: rgba(229,160,13,0.25);
    --bg0: #111113; --bg2: #222228; --bg3: #2e2e38;
    --bg-sidebar: #0d0d10; --bg-player: #09090e;
    --t1: #f0f0f5; --t2: #9898aa; --t3: #55555f;
    --border: rgba(255,255,255,0.07); --sidebar: 195px;
    font-family: 'Outfit', 'Segoe UI', system-ui, sans-serif;
    display: flex; border-radius: 14px; overflow: hidden;
    background: var(--bg0); color: var(--t1); font-size:calc(13px * var(--fs,1));
    height: var(--card-height, 580px); position: relative;
  }
  .card.theme-light {
    --gold: var(--primary-color, #e5a00d);
    --gold-bg: color-mix(in srgb, var(--primary-color, #e5a00d) 12%, transparent);
    --gold-border: color-mix(in srgb, var(--primary-color, #e5a00d) 30%, transparent);
    --bg0:#f5f5f7; --bg2:#ffffff; --bg3:#e8e8ee; --bg-sidebar:#ebebef; --bg-player:#e0e0e6;
    --t1:#111113; --t2:#55555f; --t3:#9898aa; --border:rgba(0,0,0,0.08);
  }
  .card.theme-auto {
    --gold: var(--primary-color, #e5a00d);
    --gold-bg: color-mix(in srgb, var(--primary-color, #e5a00d) 12%, transparent);
    --gold-border: color-mix(in srgb, var(--primary-color, #e5a00d) 30%, transparent);
    --bg0:var(--primary-background-color,#111113); --bg2:var(--card-background-color,#222228);
    --bg3:var(--secondary-background-color,#2e2e38);
    --bg-sidebar:var(--sidebar-background-color,var(--primary-background-color,#0d0d10));
    --bg-player:var(--sidebar-background-color,var(--primary-background-color,#09090e));
    --t1:var(--primary-text-color,#f0f0f5); --t2:var(--secondary-text-color,#9898aa);
    --t3:var(--disabled-text-color,#55555f); --border:var(--divider-color,rgba(255,255,255,0.07));
  }
  .card.theme-retro {
    --gold:#22cc00; --gold-bg:rgba(34,204,0,0.1); --gold-border:rgba(34,204,0,0.3);
    --bg0:#c0c0c0; --bg2:#d4d0c8; --bg3:#b0aca4; --bg-sidebar:#b8b4ac; --bg-player:#1a1a1a;
    --t1:#000; --t2:#444; --t3:#888; --border:rgba(0,0,0,0.3);
    font-family:'Arial','Helvetica',sans-serif; font-size:calc(16px * var(--fs,1));
  }
  .card.theme-retro,.card.theme-retro .sidebar,.card.theme-retro .logo,
  .card.theme-retro .logo-icon,.card.theme-retro .nav-btn,
  .card.theme-retro .a-art-wrap,.card.theme-retro .play-circle,
  .card.theme-retro .ar-img,.card.theme-retro .tr-art,
  .card.theme-retro .ctx-menu,.card.theme-retro .ctx-item,
  .card.theme-retro .search-wrap,.card.theme-retro .player-sel,
  .card.theme-retro .sec-btn,.card.theme-retro .sec-count,
  .card.theme-retro .retry-btn,.card.theme-retro .queue-panel,
  .card.theme-retro .queue-art,.card.theme-retro .queue-item,
  .card.theme-retro .np-art,.card.theme-retro .artist-hero,
  .card.theme-retro .artist-detail-back,.card.theme-retro .artist-radio-btn,.card.theme-retro .skel-art,
  .card.theme-retro .skel-line,.card.theme-retro .spinner,
  .card.theme-retro .toast { border-radius:0!important; }
  .card.theme-retro { background:linear-gradient(160deg,#d8d4cc 0%,#c0bcb4 30%,#b8b4ac 60%,#c8c4bc 100%); }
  .card.theme-retro .logo { background:linear-gradient(180deg,#1a1a1a 0%,#222 100%); border-bottom:2px solid #000; padding:8px 13px; }
  .card.theme-retro .logo-icon { background:#cccc00; border-top:2px solid #ffff88; border-left:2px solid #ffff88; border-bottom:2px solid #666600; border-right:2px solid #666600; }
  .card.theme-retro .logo-icon ha-icon { color:#000; --mdc-icon-color:#000; }
  .card.theme-retro .logo-name { color:#ffdd00; font-size:calc(13px * var(--fs,1)); font-weight:bold; letter-spacing:.06em; text-transform:uppercase; text-shadow:0 1px 2px rgba(0,0,0,.8); }
  .card.theme-retro .logo-sub { color:#fff; font-size:calc(9px * var(--fs,1)); letter-spacing:.12em; text-transform:uppercase; text-shadow:0 1px 1px rgba(0,0,0,.8); }
  .card.theme-retro .sidebar { background:linear-gradient(180deg,#202020 0%,#181818 50%,#1e1e1e 100%); border-right:2px solid #3a3a3a; }
  .card.theme-retro .nav-label { color:#555; font-size:calc(9px * var(--fs,1)); letter-spacing:.15em; text-transform:uppercase; }
  .card.theme-retro .nav-btn { font-size:calc(11px * var(--fs,1)); color:#787878; background:linear-gradient(180deg,#505050 0%,#2e2e2e 50%,#424242 100%); border-top:2px solid #3a3a3a; border-left:2px solid #3a3a3a; border-bottom:2px solid #080808; border-right:2px solid #080808; margin-bottom:3px; padding-left:22px; position:relative; }
  .card.theme-retro .nav-btn::before { content:''; position:absolute; left:7px; top:50%; transform:translateY(-50%); width:8px; height:8px; background:#333; border-top:1px solid #111; border-left:1px solid #111; border-bottom:1px solid #888; border-right:1px solid #888; box-shadow:inset 0 0 2px rgba(0,0,0,.5); }
  .card.theme-retro .nav-btn.active::before { background:radial-gradient(circle at 35% 35%,#88ff44,#22cc00 60%,#115500); box-shadow:0 0 4px rgba(34,204,0,.8),inset 0 0 2px rgba(255,255,255,.3); border-top-color:#44ff00; border-left-color:#44ff00; border-bottom-color:#115500; border-right-color:#115500; }
  .card.theme-retro .nav-btn:hover { background:linear-gradient(180deg,#acacac 0%,#8a8a8a 50%,#9e9e9e 100%); color:#000; }
  .card.theme-retro .nav-btn.active { background:linear-gradient(180deg,#acacac 0%,#8a8a8a 50%,#9e9e9e 100%); border-top:2px solid #707068; border-left:2px solid #707068; border-bottom:2px solid #e8e4dc; border-right:2px solid #e8e4dc; color:#000; }
  .card.theme-retro .player-bar { background:linear-gradient(180deg,#1a1a1a 0%,#111 100%); border-top:3px solid #000; }
  .card.theme-retro .np-title { color:#22cc00; font-size:calc(12px * var(--fs,1)); letter-spacing:.04em; font-weight:bold; }
  .card.theme-retro .np-artist { color:#158800; font-size:calc(10px * var(--fs,1)); }
  .card.theme-retro .ps-label { color:#444; font-size:calc(9px * var(--fs,1)); text-transform:uppercase; letter-spacing:.1em; }
  .card.theme-retro .ctrl-btn { color:#22cc00; font-size:calc(14px * var(--fs,1)); background:linear-gradient(180deg,#505050 0%,#2e2e2e 50%,#424242 100%); border-top:2px solid #3a3a3a; border-left:2px solid #3a3a3a; border-bottom:2px solid #080808; border-right:2px solid #080808; padding:3px 5px; border-radius:0!important; }
  .card.theme-retro .ctrl-btn:hover { color:#33ee00; background:linear-gradient(180deg,#bcbcbc 0%,#9a9a9a 50%,#aeaeae 100%); }
  .card.theme-retro .ctrl-btn.active { color:#22cc00; text-shadow:0 0 4px rgba(34,204,0,.5); }
  .card.theme-retro .ctrl-btn:active { border-top:2px solid #080808; border-left:2px solid #080808; border-bottom:2px solid #3a3a3a; border-right:2px solid #3a3a3a; }
  .card.theme-retro .ctrl-play { background:linear-gradient(180deg,#505050 0%,#2e2e2e 50%,#424242 100%); color:#22cc00; border-top:2px solid #3a3a3a; border-left:2px solid #3a3a3a; border-bottom:2px solid #080808; border-right:2px solid #080808; width:34px; height:34px; }
  .card.theme-retro .ctrl-play:hover { transform:none; background:linear-gradient(180deg,#bcbcbc 0%,#9a9a9a 50%,#aeaeae 100%); color:#33ee00; }
  .card.theme-retro .ctrl-play:active { border-top:2px solid #080808; border-left:2px solid #080808; border-bottom:2px solid #3a3a3a; border-right:2px solid #3a3a3a; }
  .card.theme-retro .progress-bar { background:#0a0a0a; height:5px; border-top:1px solid #000; border-bottom:1px solid #333; box-shadow:inset 0 1px 3px rgba(0,0,0,.9); }
  .card.theme-retro .progress-fill { background:linear-gradient(90deg,#22cc00,#44ff00); box-shadow:0 0 4px rgba(34,204,0,.6); }
  .card.theme-retro .vol-row { margin-top:8px; }
  .card.theme-retro .vol-slider { height:6px; -webkit-appearance:none; appearance:none; background:linear-gradient(to right,var(--vol-color,#22cc00) 0%,var(--vol-color,#22cc00) var(--vol-pct,50%),#1a1a1a var(--vol-pct,50%),#1a1a1a 100%)!important; border-top:1px solid #000; border-bottom:1px solid #444; }
  .card.theme-retro .vol-slider::-webkit-slider-thumb { -webkit-appearance:none; width:10px; height:16px; background:linear-gradient(180deg,#acacac 0%,#8a8a8a 50%,#9e9e9e 100%); border-top:2px solid #ccc; border-left:2px solid #ccc; border-bottom:2px solid #606060; border-right:2px solid #606060; cursor:pointer; border-radius:0!important; }
  .card.theme-retro .vol-slider::-moz-range-thumb { width:12px; height:18px; background:linear-gradient(180deg,#acacac 0%,#8a8a8a 50%,#9e9e9e 100%); border:2px solid #ccc; border-bottom-color:#606060; border-right-color:#606060; cursor:pointer; border-radius:0!important; }
  .card.theme-retro .vol-icon { color:#22cc00; font-size:calc(14px * var(--fs,1)); }
  .card.theme-retro .search-wrap { background:#181818; border-top:2px solid #0a0a0a; border-left:2px solid #0a0a0a; border-bottom:2px solid #4a4a4a; border-right:2px solid #4a4a4a; }
  .card.theme-retro .search-inp { color:#22cc00; font-size:calc(13px * var(--fs,1)); }
  .card.theme-retro .search-inp::placeholder { color:#336633; }
  .card.theme-retro .player-sel { background:#0f0f0f; border-top:2px solid #000; border-left:2px solid #000; border-bottom:2px solid #333; border-right:2px solid #333; color:#22cc00; font-size:calc(11px * var(--fs,1)); }
  .card.theme-retro .main { background:#222; }
  .card.theme-retro .topbar { background:#262626; border-bottom:2px solid #0a0a0a; }
  .card.theme-retro .a-name { color:#22cc00; font-size:calc(12px * var(--fs,1)); font-weight:bold; }
  .card.theme-retro .a-artist { color:#777; font-size:calc(11px * var(--fs,1)); }
  .card.theme-retro .sec-title { font-size:calc(11px * var(--fs,1)); text-transform:uppercase; letter-spacing:.1em; color:#cccc00; font-weight:bold; }
  .card.theme-retro .sec-count { background:#161616; border:1px solid #3a3a3a; color:#777; font-size:calc(10px * var(--fs,1)); }
  .card.theme-retro .a-art-wrap { border-top:2px solid #484848; border-left:2px solid #484848; border-bottom:2px solid #080808; border-right:2px solid #080808; background:#2a2a2a; }
  .card.theme-retro .play-circle { background:#1a1a1a; color:#22cc00; border-top:2px solid #444; border-left:2px solid #444; border-bottom:2px solid #000; border-right:2px solid #000; }
  .card.theme-retro .album-card.now-playing .a-art-wrap { border-top-color:#22cc00; border-left-color:#22cc00; border-bottom-color:#115500; border-right-color:#115500; }
  .card.theme-retro .sec-btn { font-size:calc(10px * var(--fs,1)); text-transform:uppercase; background:linear-gradient(180deg,#303030 0%,#1e1e1e 100%); color:#aaa; border-top:2px solid #505050; border-left:2px solid #505050; border-bottom:2px solid #080808; border-right:2px solid #080808; }
  .card.theme-retro .sec-btn:hover { background:linear-gradient(180deg,#3a3a3a 0%,#282828 100%); color:#ccc; }
  .card.theme-retro .track-row:hover { background:rgba(255,255,255,.05); }
  .card.theme-retro .track-row.playing { background:rgba(34,204,0,.12); }
  .card.theme-retro .tr-name { color:#22cc00; }
  .card.theme-retro .track-row.playing .tr-name { color:#22cc00; font-weight:bold; }
  .card.theme-retro .queue-panel { background:#1c1c1c; }
  .card.theme-retro .queue-header { border-bottom:2px solid #0a0a0a; }
  .card.theme-retro .queue-item:hover { background:rgba(255,255,255,.05); }
  .card.theme-retro .queue-item.active { background:rgba(34,204,0,.12); border-left:3px solid #22cc00; }
  .card.theme-retro .queue-item.active .qi-name { color:#22cc00; font-weight:bold; }
  .card.theme-retro .qi-name { color:#22cc00; }
  .card.theme-retro .qi-artist { color:#666; }
  .card.theme-retro .ctx-menu { background:#282828; border-top:2px solid #4a4a4a; border-left:2px solid #4a4a4a; border-bottom:2px solid #080808; border-right:2px solid #080808; box-shadow:3px 3px 0 rgba(0,0,0,.7); }
  .card.theme-retro .ctx-item { color:#ccc; font-size:calc(12px * var(--fs,1)); }
  .card.theme-retro .ctx-item:hover { background:#000080; color:#fff; }
  .card.theme-retro .spinner { border-color:#888; border-top-color:#22cc00; }
  .card.theme-retro .toast { background:#1a1a1a; color:#22cc00; border:2px solid #4a4a4a; }
  /* TOP SIDEBAR */
  .card.sidebar-top { flex-direction:column; }
  .card.sidebar-top .sidebar { width:100%; flex-direction:column; border-right:none; border-bottom:1px solid var(--border); flex-shrink:0; height:auto; }
  .card.sidebar-top > .logo { border-bottom:1px solid var(--border); padding:10px 13px; order:0; flex-shrink:0; }
  .card.sidebar-top .sidebar { order:1; }
  .card.sidebar-top .main { order:2; }
  .card.sidebar-top .nav { display:flex; flex-direction:row; flex-wrap:wrap; padding:6px 8px; gap:2px; overflow:visible; }
  .card.sidebar-top .nav-label { display:none; }
  .card.sidebar-top .nav-btn { white-space:nowrap; margin-bottom:0; width:auto; }
  .card.sidebar-top .player-bar { border-top:1px solid var(--border); display:flex; flex-direction:row; align-items:center; gap:10px; padding:6px 12px; flex-shrink:0; flex-wrap:wrap; }
  .card.sidebar-top .np-row { margin-bottom:0; flex-shrink:0; min-width:140px; max-width:200px; }
  .card.sidebar-top .controls { margin-bottom:0; gap:8px; }
  .card.sidebar-top .progress-bar,.card.sidebar-top .ps-label { display:none; }
  .card.sidebar-top .player-sel { width:130px; }
  .card.sidebar-top .vol-row { margin-top:0; min-width:100px; }
  .card.sidebar-top.player-bottom { flex-direction:column; }
  .card.sidebar-top.player-bottom .sidebar { order:0; }
  .card.sidebar-top.player-bottom .main { order:1; flex:1; min-height:0; }
  .card.sidebar-top.player-bottom .player-footer { order:3; flex-shrink:0; border-top:1px solid var(--border); background:var(--bg-player); }
  .card.sidebar-top.player-bottom .sidebar .player-bar { display:none; }
  .card.sidebar-top .player-footer { display:flex; flex-direction:row; align-items:center; gap:10px; padding:6px 12px; flex-wrap:wrap; }
  .card.sidebar-top .player-footer .np-row { margin-bottom:0; flex-shrink:0; min-width:140px; max-width:200px; }
  .card.sidebar-top .player-footer .controls { margin-bottom:0; gap:8px; }
  .card.sidebar-top .player-footer .progress-bar,.card.sidebar-top .player-footer .ps-label { display:none; }
  .card.sidebar-top .player-footer .player-sel { width:130px; }
  .card.sidebar-top .player-footer .vol-row { margin-top:0; min-width:100px; }
  .card.player-top .sidebar { flex-direction:column; }
  .card.player-top .sidebar .logo { order:0; }
  .card.player-top .sidebar .player-bar { order:1; border-top:none; border-bottom:1px solid var(--border); }
  .card.player-top .sidebar .nav { order:2; }
  /* SIDEBAR */
  .sidebar { width:var(--sidebar); background:var(--bg-sidebar); display:flex; flex-direction:column; flex-shrink:0; border-right:1px solid var(--border); }
  .logo { display:flex; align-items:center; gap:9px; padding:15px 13px 13px; border-bottom:1px solid var(--border); }
  .logo-icon { width:30px; height:30px; background:var(--gold); border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; font-size:calc(13px * var(--fs,1)); color:#111; flex-shrink:0; }
  .logo-name { font-size:calc(14px * var(--fs,1)); font-weight:600; color:var(--t1); letter-spacing:-0.2px; }
  .logo-sub { font-size:calc(10px * var(--fs,1)); color:var(--t3); }
  .nav { padding:10px 8px; flex:1; overflow-y:auto; }
  .nav-label { font-size:calc(9px * var(--fs,1)); text-transform:uppercase; letter-spacing:.1em; color:var(--t3); padding:8px 8px 4px; font-weight:500; }
  .nav-btn { display:flex; align-items:center; gap:9px; padding:4px 8px; min-height:var(--ctl-h); border-radius:var(--r-md); cursor:pointer; color:var(--t2); font-size:calc(12.5px * var(--fs,1)); transition:all .14s; margin-bottom:1px; border:1px solid transparent; background:none; width:100%; text-align:left; font-family:inherit; }
  .nav-btn:hover { background:var(--bg2); color:var(--t1); }
  .nav-btn.active { background:var(--gold-bg); color:var(--gold); border-color:var(--gold-border); font-weight:500; }
  .nav-ico { width:16px; text-align:center; font-size:calc(14px * var(--fs,1)); flex-shrink:0; }
  /* PLAYER BAR */
  .player-bar { min-width:0; max-width:100%; box-sizing:border-box; padding:11px; border-top:1px solid var(--border); background:var(--bg-player); }
  .np-row { display:flex; align-items:center; gap:8px; margin-bottom:9px; cursor:pointer; }
  .np-art { width:38px; height:38px; border-radius:var(--r-sm); background:var(--bg3); flex-shrink:0; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:calc(18px * var(--fs,1)); transition:opacity .14s; }
  .np-art:hover { opacity:.8; }
  .np-art img { width:100%; height:100%; object-fit:cover; }
  .np-info { flex:1; min-width:0; }
  .np-title { font-size:calc(12px * var(--fs,1)); font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .np-artist { font-size:calc(11px * var(--fs,1)); color:var(--t3); margin-top:1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .controls { display:flex; align-items:center; justify-content:center; gap:10px; margin-bottom:8px; }
  .ctrl-btn { background:none; border:none; color:var(--t2); cursor:pointer; font-size:calc(15px * var(--fs,1)); padding:2px; line-height:1; transition:color .12s; }
  .ctrl-btn:hover { color:var(--t1); }
  .ctrl-btn.active { color:var(--gold); }
  .ctrl-play { width:30px; height:30px; background:var(--gold); border-radius:50%; display:flex; align-items:center; justify-content:center; color:#111; font-size:calc(12px * var(--fs,1)); border:none; cursor:pointer; transition:transform .1s; }
  .ctrl-play:hover { transform:scale(1.08); }
  .progress-bar { height:3px; background:var(--bg3); border-radius:2px; margin-bottom:10px; cursor:pointer; }
  .progress-fill { height:100%; background:var(--gold); border-radius:2px; width:0; transition:width 1s linear; }
  .ps-label { font-size:calc(10px * var(--fs,1)); color:var(--t3); margin-bottom:4px; }
  .player-sel { width:100%; background:var(--bg2); border:1px solid var(--border); color:var(--t1); font-size:calc(11px * var(--fs,1)); padding:5px 7px; border-radius:var(--r-md); outline:none; cursor:pointer; font-family:inherit; }
  .player-sel:focus { border-color:var(--gold); }
  .vol-row { display:flex; align-items:center; gap:7px; margin-top:8px; min-width:0; max-width:100%; box-sizing:border-box; }
  .vol-icon { font-size:calc(12px * var(--fs,1)); color:var(--t3); flex-shrink:0; cursor:pointer; width:20px; text-align:center; display:inline-block; }
  .vol-slider { flex:1 1 0; min-width:0; width:100%; margin:0; -webkit-appearance:none; appearance:none; height:3px; border-radius:2px; outline:none; cursor:pointer; background:linear-gradient(to right,var(--gold) 0%,var(--gold) var(--vol-pct,50%),var(--bg3) var(--vol-pct,50%),var(--bg3) 100%); }
  .vol-slider::-webkit-slider-thumb { -webkit-appearance:none; width:13px; height:13px; border-radius:50%; background:var(--gold); cursor:pointer; }
  .vol-slider::-moz-range-thumb { width:13px; height:13px; border:none; border-radius:50%; background:var(--gold); cursor:pointer; }
  /* PLAYING STRIP */
  .playing-strip { display:flex; flex-direction:column; gap:3px; margin-bottom:10px; max-height:132px; overflow-y:auto; scrollbar-width:thin; scrollbar-color:var(--bg3) transparent; }
  .pl-item { display:flex; align-items:center; gap:8px; padding:4px; border-radius:var(--r-md); cursor:pointer; border:1px solid transparent; min-width:0; transition:background .12s; }
  .pl-item:hover { background:var(--bg2); }
  .pl-item.selected { background:var(--gold-bg); border-color:var(--gold-border); }
  .pl-art { width:32px; height:32px; border-radius:var(--r-sm); background-color:var(--bg3); background-size:cover; background-position:center; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:calc(14px * var(--fs,1)); color:var(--t3); }
  .pl-info { flex:1; min-width:0; }
  .pl-name { font-size:calc(11px * var(--fs,1)); font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--t1); }
  .pl-track { font-size:calc(10px * var(--fs,1)); color:var(--t3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:1px; }
  .card.sidebar-top .playing-strip { flex:0 0 100%; flex-direction:row; overflow-x:auto; overflow-y:hidden; max-height:none; margin-bottom:0; }
  .card.sidebar-top .pl-item { flex:0 0 auto; width:170px; }
  .card.theme-retro .pl-item, .card.theme-retro .pl-art { border-radius:0!important; }
  .card.theme-retro .pl-name { color:#22cc00; }
  /* MAIN */
  .main { flex:1; display:flex; flex-direction:column; overflow:hidden; min-width:0; }
  .topbar { display:flex; align-items:center; gap:9px; padding:10px 13px; border-bottom:1px solid var(--border); flex-shrink:0; }
  .search-wrap { flex:1; display:flex; align-items:center; background:var(--bg2); border:1px solid var(--border); border-radius:var(--r-md); padding:4px 11px; min-height:var(--ctl-h); gap:7px; transition:border-color .14s; }
  .search-wrap:focus-within { border-color:var(--gold-border); }
  .search-inp { background:none; border:none; color:var(--t1); font-size:calc(12.5px * var(--fs,1)); outline:none; flex:1; font-family:inherit; }
  .search-inp::placeholder { color:var(--t3); }
  .search-clear { background:none; border:none; color:var(--t3); cursor:pointer; font-size:calc(14px * var(--fs,1)); line-height:1; padding:0; display:none; }
  .search-clear.visible { display:block; }
  .scroll { flex:1; overflow-y:auto; padding:13px; scrollbar-width:thin; scrollbar-color:var(--bg3) transparent; }
  .scroll::-webkit-scrollbar { width:4px; }
  .scroll::-webkit-scrollbar-thumb { background:var(--bg3); border-radius:2px; }
  /* SECTIONS */
  .section { margin-bottom:22px; }
  .sec-hdr { display:flex; align-items:center; gap:8px; margin-bottom:11px; flex-wrap:wrap; }
  .sec-title { font-size:calc(13px * var(--fs,1)); font-weight:600; color:var(--t1); }
  .sec-count { font-size:calc(10px * var(--fs,1)); color:var(--t3); background:var(--bg2); padding:2px 7px; border-radius:var(--r-md); border:1px solid var(--border); }
  .sec-actions { display:flex; gap:5px; margin-left:auto; }
  .sec-btn { background:var(--bg2); border:1px solid var(--border); color:var(--t2); font-size:calc(10px * var(--fs,1)); padding:3px 9px; border-radius:var(--r-md); cursor:pointer; font-family:inherit; transition:all .12s; white-space:nowrap; }
  .sec-btn:hover { background:var(--gold-bg); border-color:var(--gold-border); color:var(--gold); }
  /* ALBUM / RADIO GRID */
  .album-grid,.radio-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(var(--art-size,105px),1fr)); gap:11px; }
  .album-card { cursor:pointer; position:relative; }
  .album-card.now-playing .a-art-wrap { border-color:var(--gold); box-shadow:0 0 0 1px var(--gold); }
  .a-art-wrap { width:100%; aspect-ratio:1; border-radius:var(--r-lg); background:var(--bg2); margin-bottom:6px; position:relative; overflow:hidden; border:1px solid var(--border); transition:transform .14s,border-color .14s; display:flex; align-items:center; justify-content:center; }
  .album-card:hover .a-art-wrap { transform:translateY(-2px); }
  .a-art-wrap img { width:100%; height:100%; object-fit:cover; display:block; position:absolute; inset:0; }
  .a-art-wrap svg { flex-shrink:0; }
  .a-overlay { position:absolute; inset:0; background:rgba(0,0,0,.52); display:flex; align-items:center; justify-content:center; opacity:0; transition:opacity .14s; z-index:2; }
  .album-card:hover .a-overlay { opacity:1; }
  .play-circle { width:36px; height:36px; background:var(--gold); border-radius:50%; display:flex; align-items:center; justify-content:center; color:#111; font-size:calc(13px * var(--fs,1)); transform:scale(.85); transition:transform .14s; }
  .album-card:hover .play-circle { transform:scale(1); }
  .playing-badge { position:absolute; bottom:5px; left:5px; z-index:3; background:var(--gold); border-radius:var(--r-sm); padding:2px 5px; font-size:calc(9px * var(--fs,1)); color:#111; font-weight:600; display:none; }
  .album-card.now-playing .playing-badge { display:block; }
  /* Tapped, waiting for the player (e.g. a Cast group connecting) */
  .album-card.play-pending .a-art-wrap { border-color:var(--gold); box-shadow:0 0 0 1px var(--gold); }
  .album-card.play-pending .a-overlay { opacity:1; }
  .album-card.play-pending .play-circle { display:none; }
  .album-card.play-pending .a-art-wrap::after { content:''; position:absolute; inset:0; margin:auto; z-index:4; width:26px; height:26px; border:3px solid rgba(255,255,255,.35); border-top-color:var(--gold); border-radius:50%; animation:spin .75s linear infinite; }
  .artist-card.play-pending .ar-img { border-color:var(--gold); animation:shimmer 1s ease-in-out infinite; }
  .track-row.play-pending { background:var(--gold-bg); }
  .track-row.play-pending .tr-name { color:var(--gold); }
  .track-row.play-pending::after { content:''; flex:0 0 14px; width:14px; height:14px; border:2px solid var(--bg3); border-top-color:var(--gold); border-radius:50%; animation:spin .75s linear infinite; }
  .a-name { font-size:calc(11.5px * var(--fs,1)); font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--t1); }
  .a-artist { font-size:calc(10.5px * var(--fs,1)); color:var(--t3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:1px; }
  .a-year { font-size:calc(10px * var(--fs,1)); color:var(--t3); opacity:.7; }
  /* ARTIST GRID */
  .artist-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(var(--art-size,105px),1fr)); gap:13px; }
  .artist-card { cursor:pointer; text-align:center; }
  .ar-img { width:calc(var(--art-size,105px) * 0.92); height:calc(var(--art-size,105px) * 0.92); border-radius:50%; background:var(--bg2); margin:0 auto 7px; overflow:hidden; border:2px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:26px; color:var(--t3); transition:border-color .14s,transform .14s; }
  .artist-card:hover .ar-img { border-color:var(--gold); transform:scale(1.04); }
  .ar-img img { width:100%; height:100%; object-fit:cover; }
  .ar-img svg { flex-shrink:0; }
  .ar-name { font-size:calc(11.5px * var(--fs,1)); font-weight:500; }
  /* TRACK LIST */
  .track-row { display:flex; align-items:center; gap:10px; padding:6px 8px; border-radius:var(--r-md); cursor:pointer; transition:background .1s; }
  .track-row:hover { background:var(--bg2); }
  .track-row.playing { background:var(--gold-bg); }
  .tr-num { width:18px; font-size:calc(11px * var(--fs,1)); color:var(--t3); text-align:center; flex-shrink:0; }
  .track-row.playing .tr-num { color:var(--gold); }
  .tr-art { width:calc(var(--art-size,105px) * 0.305); height:calc(var(--art-size,105px) * 0.305); border-radius:var(--r-sm); background:var(--bg3); flex-shrink:0; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:calc(15px * var(--fs,1)); }
  .tr-art img { width:100%; height:100%; object-fit:cover; }
  .tr-art svg { flex-shrink:0; }
  .tr-info { flex:1; min-width:0; }
  .tr-name { font-size:calc(12.5px * var(--fs,1)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .track-row.playing .tr-name { color:var(--gold); font-weight:500; }
  .tr-meta { font-size:calc(11px * var(--fs,1)); color:var(--t3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tr-dur { font-size:calc(11px * var(--fs,1)); color:var(--t3); flex-shrink:0; }
  /* CONTEXT MENU */
  .ctx-menu { position:fixed; background:var(--bg2); border:1px solid var(--border); border-radius:var(--r-lg); padding:5px; z-index:999; min-width:160px; box-shadow:0 8px 24px rgba(0,0,0,.6); }
  .ctx-item { display:flex; align-items:center; gap:9px; padding:8px 11px; border-radius:var(--r-md); cursor:pointer; font-size:calc(12.5px * var(--fs,1)); color:var(--t1); transition:background .1s; }
  .ctx-item:hover { background:var(--bg3); }
  .ctx-ico { font-size:calc(14px * var(--fs,1)); width:18px; text-align:center; }
  /* TOAST */
  .vol-toast { position:absolute; left:50%; bottom:76px; transform:translateX(-50%); min-width:64px; text-align:center; background:var(--bg3); color:var(--t1); border:1px solid var(--gold-border); padding:6px 16px; border-radius:var(--r-md); font-size:calc(16px * var(--fs,1)); font-weight:600; font-variant-numeric:tabular-nums; z-index:1000; box-shadow:0 4px 16px rgba(0,0,0,.5); pointer-events:none; opacity:0; transition:opacity .15s; }
  .vol-toast.show { opacity:1; }
  .toast { position:absolute; left:50%; bottom:70px; transform:translateX(-50%); background:var(--bg3); color:var(--t1); border:1px solid var(--gold-border); padding:8px 14px; border-radius:var(--r-md); font-size:calc(12px * var(--fs,1)); z-index:1000; box-shadow:0 4px 16px rgba(0,0,0,.5); max-width:80%; text-align:center; pointer-events:none; }
  /* QUEUE PANEL */
  .queue-panel { position:absolute; inset:0; background:var(--bg-sidebar); display:flex; flex-direction:column; z-index:10; animation:slideUp .2s ease; }
  @keyframes slideUp { from { transform:translateY(20px); opacity:0; } to { transform:none; opacity:1; } }
  .queue-header { display:flex; align-items:center; gap:10px; padding:14px; border-bottom:1px solid var(--border); flex-shrink:0; }
  .queue-art { width:48px; height:48px; border-radius:var(--r-md); background:var(--bg3); overflow:hidden; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:22px; }
  .queue-art img { width:100%; height:100%; object-fit:cover; }
  .queue-title-wrap { flex:1; min-width:0; }
  .queue-title { font-size:calc(13px * var(--fs,1)); font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .queue-subtitle { font-size:calc(11px * var(--fs,1)); color:var(--t3); margin-top:2px; }
  .queue-close { background:none; border:none; color:var(--t2); font-size:calc(18px * var(--fs,1)); cursor:pointer; padding:4px; flex-shrink:0; }
  .queue-close:hover { color:var(--t1); }
  .queue-scroll { flex:1; overflow-y:auto; padding:8px; scrollbar-width:thin; scrollbar-color:var(--bg3) transparent; }
  .queue-item { display:flex; align-items:center; gap:9px; padding:7px 8px; border-radius:var(--r-md); cursor:pointer; transition:background .1s; }
  .queue-item:hover { background:var(--bg2); }
  .queue-item.active { background:var(--gold-bg); }
  .queue-item.active .qi-name { color:var(--gold); font-weight:500; }
  .queue-item.past { opacity:.45; }
  .qi-num { width:20px; font-size:calc(11px * var(--fs,1)); color:var(--t3); text-align:center; flex-shrink:0; }
  .queue-item.active .qi-num { color:var(--gold); }
  .qi-art { width:30px; height:30px; border-radius:var(--r-sm); background:var(--bg3); flex-shrink:0; overflow:hidden; display:flex; align-items:center; justify-content:center; font-size:calc(13px * var(--fs,1)); }
  .qi-art img { width:100%; height:100%; object-fit:cover; }
  .qi-info { flex:1; min-width:0; }
  .qi-name { font-size:calc(12px * var(--fs,1)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .qi-artist { font-size:calc(10.5px * var(--fs,1)); color:var(--t3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .qi-dur { font-size:calc(11px * var(--fs,1)); color:var(--t3); flex-shrink:0; }
  /* QUEUE AS A MAIN-WINDOW TAB: the page scroller does the scrolling, not the list */
  .queue-tab .queue-header { padding:0 4px 12px; }
  .queue-tab .queue-scroll { overflow:visible; flex:none; padding:8px 0 0; }
  .qi-grip { align-self:stretch; width:26px; flex-shrink:0; display:flex; align-items:center; justify-content:center; cursor:grab; touch-action:none; margin-right:-4px; }
  .qi-grip::before { content:''; width:12px; height:11px; opacity:.55; background:repeating-linear-gradient(to bottom,var(--t3) 0 2px,transparent 2px 4.5px); }
  .qi-grip:hover::before { opacity:1; }
  .queue-item.dragging { position:relative; z-index:5; background:var(--bg3); box-shadow:0 4px 14px rgba(0,0,0,.45); cursor:grabbing; transition:none; user-select:none; -webkit-user-select:none; }
  .queue-item.dragging .qi-grip { cursor:grabbing; }
  .queue-item.active .qi-grip { display:none; }
  .queue-item.dragging.past { opacity:.9; }
  .queue-item.drop-before { box-shadow:inset 0 2px 0 var(--gold); }
  .queue-item.drop-after { box-shadow:inset 0 -2px 0 var(--gold); }
  .queue-actions { display:flex; align-items:center; gap:8px; padding:0 4px 10px; border-bottom:1px solid var(--border); flex-wrap:wrap; }
  .queue-panel .queue-actions { padding:10px 14px; }
  .queue-actions .retry-btn { margin-top:0; }
  .queue-actions .retry-btn.secondary { background:none; color:var(--t2); border-color:var(--border); }
  .queue-actions .retry-btn[disabled] { opacity:.5; cursor:default; }
  .queue-name-inp { flex:1; min-width:140px; background:var(--bg2); color:var(--t1); border:1px solid var(--border); border-radius:var(--r-md); padding:7px 10px; font-size:calc(12px * var(--fs,1)); font-family:inherit; outline:none; }
  .queue-name-inp:focus { border-color:var(--gold-border); }
  /* ARTIST DETAIL */
  .artist-hdr { display:flex; gap:13px; margin-bottom:16px; align-items:flex-start; }
  .artist-hero { width:90px; height:90px; border-radius:50%; background:var(--bg2); flex-shrink:0; overflow:hidden; border:2px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:36px; }
  .artist-hero img { width:100%; height:100%; object-fit:cover; }
  .artist-detail-name { font-size:calc(17px * var(--fs,1)); font-weight:600; margin-bottom:6px; }
  .artist-detail-back { background:var(--bg2); color:var(--t1); border:1px solid var(--border); padding:6px 12px; border-radius:var(--r-md); font-size:calc(12px * var(--fs,1)); cursor:pointer; font-family:inherit; transition:background .13s; }
  .artist-detail-back:hover { background:var(--bg3); }
  .artist-info { flex:1; min-width:0; }
  .artist-btns { display:flex; gap:8px; flex-wrap:wrap; }
  .artist-radio-btn { background:var(--gold-bg); color:var(--gold); border:1px solid var(--gold-border); padding:6px 12px; border-radius:var(--r-md); font-size:calc(12px * var(--fs,1)); font-weight:500; cursor:pointer; font-family:inherit; }
  .artist-radio-btn:hover { filter:brightness(1.15); }
  .album-meta { margin-top:8px; font-size:calc(12px * var(--fs,1)); color:var(--t2); }
  .album-stats { font-size:calc(11px * var(--fs,1)); color:var(--t3); margin-bottom:8px; }
  .artist-genres { margin-top:10px; font-size:calc(11px * var(--fs,1)); color:var(--t3); text-transform:uppercase; letter-spacing:.06em; }
  .artist-bio { margin-top:8px; font-size:calc(12px * var(--fs,1)); line-height:1.55; color:var(--t2); white-space:pre-line; }
  .artist-bio.clamped { display:-webkit-box; -webkit-line-clamp:5; -webkit-box-orient:vertical; overflow:hidden; }
  .artist-bio-more { background:none; border:none; color:var(--gold); padding:4px 0 0; font-size:calc(11.5px * var(--fs,1)); cursor:pointer; font-family:inherit; }
  /* SKELETON */
  .skeleton-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(105px,1fr)); gap:11px; }
  .skel-art { width:100%; aspect-ratio:1; border-radius:var(--r-lg); background:var(--bg2); margin-bottom:6px; animation:shimmer 1.4s ease infinite; }
  .skel-line { height:10px; border-radius:var(--r-sm); background:var(--bg2); margin-bottom:5px; animation:shimmer 1.4s ease infinite; }
  .skel-line.short { width:60%; }
  @keyframes shimmer { 0%,100% { opacity:.5; } 50% { opacity:1; } }
  /* STATE */
  .state-box { display:flex; flex-direction:column; align-items:center; justify-content:center; height:180px; gap:10px; color:var(--t3); text-align:center; padding:0 20px; }
  .lazy-sentinel { display:flex; align-items:center; justify-content:center; padding:16px 0 8px; min-height:30px; }
  .spinner { width:22px; height:22px; border:2px solid var(--bg3); border-top-color:var(--gold); border-radius:50%; animation:spin .75s linear infinite; }
  @keyframes spin { to { transform:rotate(360deg); } }
  .err-txt { font-size:calc(12px * var(--fs,1)); line-height:1.6; color:var(--t2); }
  .retry-btn { background:var(--gold-bg); color:var(--gold); border:1px solid var(--gold-border); padding:7px 16px; border-radius:var(--r-md); font-size:calc(12px * var(--fs,1)); font-weight:500; cursor:pointer; font-family:inherit; margin-top:4px; }
  .retry-btn:hover { background:var(--gold); color:#111; }
  /* Disable native touch interactions on scroll content */
  .scroll .album-card, .scroll .track-row, .scroll .artist-card { -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
  .a-art-wrap, .ar-img, .tr-art { -webkit-touch-callout: none; }
`;

// Default ordering for home-dashboard sections and search-result sections,
// plus their display labels — shared by the card (rendering) and the
// editor (the reorder UI).
const DEFAULT_HOME_ORDER = ['continue_podcasts','continue_audiobooks','favourite_playlists','favourite_albums','favourite_artists','favourite_tracks','radio','recently_played','recently_added','discover'];
const DEFAULT_SEARCH_ORDER = ['albums','artists','tracks','playlists','podcasts','audiobooks','radio'];
const HOME_ORDER_LABELS = {
  continue_podcasts: 'Up Next \u2013 Podcasts', continue_audiobooks: 'Continue Listening \u2013 Audiobooks',
  favourite_playlists: 'Favourite Playlists', favourite_albums: 'Favourite Albums', favourite_artists: 'Favourite Artists',
  favourite_tracks: 'Favourite Tracks', radio: 'Radio Stations', recently_played: 'Recently Played',
  recently_added: 'Recently Added', discover: 'Discover',
};
const SEARCH_ORDER_LABELS = { albums: 'Albums', artists: 'Artists', tracks: 'Tracks', playlists: 'Playlists', podcasts: 'Podcasts', audiobooks: 'Audiobooks', radio: 'Radio' };

// Media types the context menu will consider for "Add to / Remove from
// favourites". Podcast episodes are deliberately absent (MA only favourites
// the show, not individual episodes). For anything listed here the option is
// only shown if MA reports a boolean `favorite` flag on the item — items
// without one are treated as "not favouritable" and the option is hidden.
const FAVOURITABLE_TYPES = ['artist','album','track','playlist','radio','podcast','audiobook'];

// Given a configured order array (may be missing/short/stale), returns a
// complete, de-duplicated order covering every known key — falls back to
// defaultOrder and appends any keys the person's saved order left out.
function resolveOrder(configured, defaultOrder, labels) {
  const order = (configured && configured.length ? configured : defaultOrder).filter(k => labels[k]);
  defaultOrder.forEach(k => { if (!order.includes(k)) order.push(k); });
  return order;
}

class MABrowserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null; this._config = {}; this._maUrl = '';
    this._view = 'home'; this._navStack = []; this._curScreen = null; this._players = []; this._selectedPlayer = null;
    this._pollTimer = null; this._searchTimer = null; this._built = false;
    this._imgCache = {}; this._imgObserver = null;
    this._libCache = {}; this._libCacheTTL = 300000;
    this._lastNpKey = ''; this._nowPlayingUri = '';
    this._queueVisible = false; this._ctxMenu = null;
    this._ws = null; this._wsReady = false; this._wsMsgId = 100; this._wsPending = {};
    this._maQueueState = null; this._progressTimer = null;
    this._manualAt = 0; this._areaId = null; this._areaTs = 0; this._lastStripKey = '';
    // True while the player list is the "any media_player" last-resort fallback
    // (i.e. no configured or Music Assistant players exist yet).
    this._playersAreFallback = false; this._staleCheckAt = 0;
  }

  setConfig(config) {
    if (!config.config_entry_id) throw new Error('ma-browser-card: config_entry_id is required.\nFind it in HA \u2192 Settings \u2192 Devices & Services \u2192 Music Assistant integration \u2192 three-dot menu \u2192 Copy entry ID.');
    if (!config.ma_url && !config.ma_addon_slug) throw new Error('ma-browser-card: set ma_addon_slug for ingress, or ma_url for a direct connection.');
    if (config.ma_addon_slug && !/^[a-zA-Z0-9_-]+$/.test(config.ma_addon_slug)) {
      throw new Error('ma-browser-card: ma_addon_slug must be an add-on slug, not a URL.');
    }
    this._stopMA();
    this._config = config;
    this._directMaUrl = (config.ma_url || '').replace(/\/$/, '');
    this._maUrl = config.ma_addon_slug ? '' : this._directMaUrl;
    this._maToken = (config.ma_token || '').trim();
    this._imgCache = {}; this._libCache = {};
    const cardEl = this._built && this.shadowRoot && this.shadowRoot.querySelector('.card');
    if (cardEl) cardEl.style.setProperty('--fs', this._fontScale());
    if (this._built && this.isConnected) this._init();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) { this._build(); this._built = true; this._init(); }
    else if (this._players.length === 0 || this._playersStale()) this._loadPlayers();
  }

  // True when a player that belongs in the list has appeared since it was built
  // (e.g. MA's entities registering after a Home Assistant restart).
  //  - players: configured  -> only when a configured entity newly exists in hass.states,
  //    so there is no rebuild loop while it is still missing.
  //  - auto-detect mode     -> scans for an MA-looking player not in the list,
  //    throttled to once every 2 seconds because hass updates very frequently.
  _playersStale() {
    const h = this._hass; if (!h) return false;
    const cur = new Set(this._players.map(p => p.entity_id));
    const cfg = this._config.players;
    if (cfg?.length) return cfg.some(id => h.states[id] && !cur.has(id));
    const now = Date.now(); if (this._staleCheckAt && now - this._staleCheckAt < 2000) return false;
    this._staleCheckAt = now;
    return Object.values(h.states).some(e => {
      if (!e.entity_id.startsWith('media_player.') || cur.has(e.entity_id)) return false;
      const a = e.attributes; return a.app_id === 'music_assistant' || a.mass_player_type || a.active_queue;
    });
  }

  _hexToRgba(hex, alpha) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '');
    if (!m) return hex;
    const r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // Text scale relative to the 13px default; font_size is the base size in px.
  _fontScale() {
    const base = Number(this._config.font_size);
    const px = Number.isFinite(base) && base > 0 ? Math.min(28, Math.max(8, base)) : 13;
    return +(px / 13).toFixed(4);
  }

  _build() {
    const height       = this._config.height || 580;
    const tileSize     = this._config.tile_size || 105;
    const theme        = this._config.theme || 'auto';
    const themeClass   = theme === 'light' ? 'theme-light' : theme === 'auto' ? 'theme-auto' : theme === 'retro' ? 'theme-retro' : '';
    const sidebarWidth = this._config.sidebar_width ? `${this._config.sidebar_width}px` : '195px';
    const sidebarTop   = this._config.sidebar_position === 'top';
    const playerTop    = this._config.player_position  === 'top';
    const showTitle    = this._config.show_title !== false;
    const cardTitle    = this._config.title    || 'Music';
    const cardSubtitle = this._config.subtitle || 'Music Assistant';
    const cardIcon     = this._config.icon     || 'mdi:music';
    if (this._config.columns) this.style.gridColumn = `span ${this._config.columns}`;
    const classes = [themeClass, sidebarTop ? 'sidebar-top' : 'sidebar-left', playerTop ? 'player-top' : 'player-bottom'].filter(Boolean).join(' ');

    // Custom colour overrides — layered on top of whichever theme is selected
    // via inline CSS custom properties (inline style always wins over class rules).
    const cc = this._config.custom_colors;
    let colorVarsStyle = '';
    if (cc) {
      const varMap = { accent: '--gold', background: '--bg0', surface: '--bg2', elevated: '--bg3', text: '--t1', text_nav: '--t2', other_text: '--t3', border: '--border' };
      const parts = [];
      Object.keys(varMap).forEach(key => { if (cc[key]) parts.push(`${varMap[key]}:${cc[key]}`); });

      if (cc.surface) {
        parts.push(`--bg-sidebar:${cc.surface}`);
        parts.push(`--bg-player:${cc.surface}`);
      }
      if (cc.accent) {
        parts.push(`--gold-bg:${this._hexToRgba(cc.accent, 0.13)}`);
        parts.push(`--gold-border:${this._hexToRgba(cc.accent, 0.25)}`);
      }
      if (parts.length) colorVarsStyle = ';' + parts.join(';');
    }

    const playerBarHtml = `<div class="player-bar">
        <div class="playing-strip" id="playingStrip" style="display:none"></div>
        <div class="np-row" id="npRow"><div class="np-art" id="npArt">&#9834;&#xFE0E;</div>
          <div class="np-info"><div class="np-title" id="npTitle">Nothing playing</div><div class="np-artist" id="npArtist">&mdash;</div></div></div>
        <div class="controls">
          <button class="ctrl-btn" id="btnShuffle" title="Shuffle">&#x21C4;&#xFE0E;</button>
          <button class="ctrl-btn" id="btnPrev">&#x23EE;&#xFE0E;</button>
          <button class="ctrl-play" id="btnPlay">&#x25B6;&#xFE0E;</button>
          <button class="ctrl-btn" id="btnNext">&#x23ED;&#xFE0E;</button>
          <button class="ctrl-btn" id="btnRepeat" title="Repeat">&#x21BA;&#xFE0E;</button>
          <button class="ctrl-btn" id="btnClearQueue" title="Clear queue">&#x2298;&#xFE0E;</button>
        </div>
        <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
        <div class="ps-label">Playing on</div>
        <select class="player-sel" id="playerSel"><option value="">Loading&hellip;</option></select>
        <div class="vol-row">
          <span class="vol-icon" id="volIcon">&#128264;&#xFE0E;</span>
          <input class="vol-slider" id="volSlider" type="range" min="0" max="100" value="50" style="--vol-pct:50%" />
        </div>
      </div>`;

    const logoHtml = showTitle ? `<div class="logo">
        <div class="logo-icon"><ha-icon icon="${cardIcon}" style="--mdc-icon-size:18px;color:#111;"></ha-icon></div>
        <div><div class="logo-name">${cardTitle}</div><div class="logo-sub">${cardSubtitle}</div></div>
      </div>` : '';

    const navHtml = `<nav class="nav">
        <div class="nav-label">Library</div>
        <button class="nav-btn active" data-view="home"><span class="nav-ico">&#x2302;&#xFE0E;</span>Home</button>
        <button class="nav-btn" data-view="radio"><span class="nav-ico">&#x223F;&#xFE0E;</span>Radio</button>
        <button class="nav-btn" data-view="albums"><span class="nav-ico">&#x25C9;&#xFE0E;</span>Albums</button>
        <button class="nav-btn" data-view="artists"><span class="nav-ico">&#x266A;&#xFE0E;</span>Artists</button>
        <button class="nav-btn" data-view="tracks"><span class="nav-ico">&#x266B;&#xFE0E;</span>Tracks</button>
        <button class="nav-btn" data-view="playlists"><span class="nav-ico">&#x2630;&#xFE0E;</span>Playlists</button>
        ${this._config.show_podcasts?`<button class="nav-btn" data-view="podcasts"><span class="nav-ico">&#x1F399;&#xFE0E;</span>Podcasts</button>`:''}
        ${this._config.show_audiobooks?`<button class="nav-btn" data-view="audiobooks"><span class="nav-ico">&#x1F56E;&#xFE0E;</span>Audiobooks</button>`:''}
        <div class="nav-label">Player</div>
        <button class="nav-btn" data-view="queue"><span class="nav-ico">&#x2261;&#xFE0E;</span>Queue</button>
      </nav>`;

    const outerLogo    = sidebarTop ? logoHtml : '';
    const innerContent = playerTop
      ? (sidebarTop ? '' : logoHtml) + playerBarHtml + navHtml
      : (sidebarTop ? '' : logoHtml) + navHtml + (sidebarTop ? '' : playerBarHtml);
    const bottomPlayer = (sidebarTop && !playerTop)
      ? playerBarHtml.replace('class="player-bar"', 'class="player-bar player-footer"')
      : '';

    this.shadowRoot.innerHTML = `<style>${CSS}</style>
    <div class="card ${classes}" style="--card-height:${height}px;--sidebar:${sidebarWidth};--art-size:${tileSize}px;--fs:${this._fontScale()}${colorVarsStyle}">
      ${outerLogo}<div class="sidebar">${innerContent}</div>
      <div class="main">
        <div class="topbar"><div class="search-wrap">
          <span style="font-size:calc(14px * var(--fs,1));color:var(--t3)">&#x2315;&#xFE0E;</span>
          <input class="search-inp" id="searchInp" type="text" placeholder="Search everything&hellip;" />
          <button class="search-clear" id="searchClear">&#x2715;&#xFE0E;</button>
        </div></div>
        <div class="scroll" id="scroll"><div class="state-box"><div class="spinner"></div><span>Connecting&hellip;</span></div></div>
      </div>
      ${bottomPlayer}
    </div>`;

    this.shadowRoot.querySelectorAll('.nav-btn').forEach(btn =>
      btn.addEventListener('click', () => this._nav(btn.dataset.view, btn))
    );
    const searchEl = this.shadowRoot.getElementById('searchInp');
    const clearBtn = this.shadowRoot.getElementById('searchClear');
    const searchHandler = () => {
      const q = searchEl.value;
      clearBtn.classList.toggle('visible', q.length > 0);
      clearTimeout(this._searchTimer);
      this._searchTimer = setTimeout(() => {
        this._navStack = [];
        q.trim() ? this._renderGlobalSearch(q.trim()) : this._renderView(this._view);
      }, 400);
    };
    searchEl.addEventListener('input', searchHandler);
    searchEl.addEventListener('keyup', searchHandler);
    searchEl.addEventListener('keydown', e => e.stopPropagation());
    clearBtn.addEventListener('click', () => { searchEl.value = ''; clearBtn.classList.remove('visible'); this._navStack = []; this._renderView(this._view); });
    this.shadowRoot.getElementById('playerSel').addEventListener('change', e => {
      const v = e.target.value;
      if (v) this._selectPlayer(v, true); else this._selectedPlayer = null;
    });
    this.shadowRoot.getElementById('btnPlay').addEventListener('click', () => this._togglePlay());
    this.shadowRoot.getElementById('btnPrev').addEventListener('click', () => this._playerCmd('previous'));
    this.shadowRoot.getElementById('btnNext').addEventListener('click', () => this._playerCmd('next'));
    this.shadowRoot.getElementById('btnShuffle').addEventListener('click', () => this._toggleShuffle());
    this.shadowRoot.getElementById('btnRepeat').addEventListener('click', () => this._toggleRepeat());
    this.shadowRoot.getElementById('btnClearQueue').addEventListener('click', () => this._clearQueue());
    this.shadowRoot.getElementById('npRow').addEventListener('click', () => this._toggleQueue());
    this.shadowRoot.getElementById('playingStrip').addEventListener('click', e => {
      const it = e.target.closest('.pl-item');
      if (it && it.dataset.entity) this._selectPlayer(it.dataset.entity, true);
    });
    const volEl = this.shadowRoot.getElementById('volSlider');
    volEl.addEventListener('input', e => {
      const pct = e.target.value;
      volEl.style.setProperty('--vol-pct', pct + '%');
      volEl.style.setProperty('--vol-color', this._volColor(+pct));
      const v = pct / 100;
      this.shadowRoot.getElementById('volIcon').innerHTML = v === 0 ? '&#128263;&#xFE0E;' : v < 0.3 ? '&#128264;&#xFE0E;' : v < 0.7 ? '&#128265;&#xFE0E;' : '&#128266;&#xFE0E;';
      this._setVolume(v);
      this._showVolToast(+pct);
    });
    // keep the % toast up while the slider is held, hide it shortly after release
    volEl.addEventListener('pointerdown', () => { this._volHeld = true; this._showVolToast(+volEl.value); });
    const volRelease = () => { this._volHeld = false; this._hideVolToastSoon(600); };
    volEl.addEventListener('pointerup', volRelease);
    volEl.addEventListener('pointercancel', volRelease);
    volEl.addEventListener('change', volRelease);
    this.shadowRoot.getElementById('volIcon').addEventListener('click', () => this._toggleMute());
    this._attachClickHandler();
    this._boundDismissCtx = () => this._dismissCtx();
    document.addEventListener('click', this._boundDismissCtx);
    this.shadowRoot.addEventListener('click', e => { if (this._ctxMenu && !this._ctxMenu.contains(e.target)) this._dismissCtx(); });
    // Suppress native context menu on images so our long-press handler works
    this.shadowRoot.addEventListener('contextmenu', e => {
      if (e.target.closest('.scroll')) e.preventDefault();
    });
  }

  async _init() {
    const generation = this._maGeneration;
    try {
      await this._prepareMA();
      if (!this.isConnected || generation !== this._maGeneration) return;
      this._loadPlayers(); this._connectMA();
      await this._renderHome();
      if (!this.isConnected || generation !== this._maGeneration) return;
      this._startPoll();
    } catch(e) { if (this.isConnected && generation === this._maGeneration) this._err(e); }
  }

  _$ = id => this.shadowRoot.getElementById(id);
  _scroll = () => this._$('scroll');
  _skeleton(count=8) { return `<div class="section"><div class="skeleton-grid">${Array.from({length:count},()=>`<div class="skel-card"><div class="skel-art"></div><div class="skel-line"></div><div class="skel-line short"></div></div>`).join('')}</div></div>`; }
  _loading() { this._lazyStop(); if (this._imgObserver) this._imgObserver.disconnect(); this._scroll().innerHTML = this._skeleton(); }
  _err(e, retryFn) {
    this._lazyStop();
    const msg = this._esc(e?.message||String(e));
    this._scroll().innerHTML = `<div class="state-box"><div>&#x26A0;</div><div class="err-txt">${msg}</div>${retryFn?`<button class="retry-btn" id="retryBtn">Try again</button>`:''}</div>`;
    if (retryFn) { const btn=this._scroll().querySelector('#retryBtn'); if(btn) btn.addEventListener('click',retryFn); }
  }
  _esc(s) { return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  _fmtDur(sec) { if(!sec) return''; return `${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}`; }
  _artUrl(item) {
    if(!item) return null;
    const direct=this._imageUrl(item.image||item.image_url||item.album?.image||item.album?.image_url);
    if(direct) return direct;
    // Items from the direct MA WebSocket carry image as an object (or only metadata.images),
    // not a URL string, so resolve those through the MA image proxy.
    if(this._maUrl){
      const viaMa=this._maItemArtUrl(item)||(item.album?this._maItemArtUrl(item.album):null);
      if(viaMa) return viaMa;
    }
    return null;
  }
  _artistName(item) { return item?.artists?.length ? item.artists.map(a=>a.name).join(', ') : ''; }
  // Favourite state carried on the rendered element so the context menu can
  // be contextual without another lookup. Absent = MA didn't report one.
  _favAttr(item) { return typeof item?.favorite==='boolean' ? ` data-fav="${item.favorite?1:0}"` : ''; }

  // ── Placeholders ─────────────────────────────────────────────
  // SVG fallbacks used when MA logo image fails or for specific types
  _svgPlaceholder(mediaType) {
    const c = 'var(--t3)';
    switch (mediaType) {
      case 'playlist':
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h12v2H3v-2z"/></svg>`;
      case 'radio':
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M3.24 6.15C2.51 6.43 2 7.17 2 8v12a2 2 0 002 2h16a2 2 0 002-2V8c0-1.1-.9-2-2-2H8.3l8.26-3.34L15.88 1 3.24 6.15zM12 18a3 3 0 110-6 3 3 0 010 6zm7-10a1 1 0 110 2 1 1 0 010-2z"/></svg>`;
      case 'track':
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M12 3v10.55A4 4 0 1014 17V7h4V3h-6z"/></svg>`;
      case 'artist':
        return `<svg viewBox="0 0 24 24" width="50%" height="50%" fill="${c}"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
      case 'podcast':
      case 'podcast_episode':
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z"/></svg>`;
      case 'audiobook':
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>`;
      default:
        return `<svg viewBox="0 0 24 24" width="40%" height="40%" fill="${c}"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-5.5a1 1 0 100 2 1 1 0 000-2z"/></svg>`;
    }
  }

  // For tracks and artists: SVG is more meaningful (music note / person).
  // For albums, playlists, radio: MA logo is loaded via _loadMaLogo().
  // _placeholder() returns the SVG as an immediate render; _loadMaLogo() 
  // then replaces it with the MA logo if the fetch succeeds.
  _placeholder(mediaType) {
    return this._svgPlaceholder(mediaType);
  }

  // Render the MA logo SVG as placeholder — matches MA's own branding,
  // no network request needed, always works regardless of ma_url accessibility.
  _loadMaLogo(el, mediaType) {
    if (!el || !el.isConnected) return;
    el.innerHTML = `<svg width="100%" height="100%" style="display:block;position:absolute;inset:0;object-fit:cover;" preserveAspectRatio="xMidYMax meet" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M109.394 4.3814C115.242 -1.46047 124.788 -1.46047 130.606 4.3814L229.394 103.269C235.242 109.111 240 120.643 240 128.907V219.017L239.995 219.373C239.789 227.459 233.114 234.001 225 234.001H15C6.75759 234.001 2.40473e-05 227.22 0 218.987V128.877C0.000120331 120.613 4.78834 109.081 10.6064 103.239L109.394 4.3814Z" fill="#F2F4F9"/> <path d="M109.394 4.3814C115.242 -1.46047 124.788 -1.46047 130.606 4.3814L229.394 103.269C235.242 109.111 240 120.643 240 128.907V219.017L239.995 219.373C239.789 227.459 233.114 234.001 225 234.001H15C6.75759 234.001 2.40473e-05 227.22 0 218.987V128.877C0.000120331 120.613 4.78834 109.081 10.6064 103.239L109.394 4.3814ZM36 120.001C31.5817 120.001 28 123.582 28 128.001V206.001H44V128.001C44 123.582 40.4183 120.001 36 120.001ZM68 120.001C63.5817 120.001 60 123.582 60 128.001V206.001H76V128.001C76 123.582 72.4183 120.001 68 120.001ZM100 120.001C95.5817 120.001 92 123.582 92 128.001V206.001H108V128.001C108 123.582 104.418 120.001 100 120.001ZM158.393 120.427C154.2 119.032 149.671 121.3 148.275 125.492L121.479 206.001H138.342L163.456 130.544C164.851 126.352 162.584 121.823 158.393 120.427ZM188.708 125.492C187.313 121.3 182.783 119.032 178.591 120.427C174.399 121.823 172.131 126.352 173.526 130.544L198.642 206.001H215.504L188.708 125.492Z" fill="#18BCF2"/> </svg>`;  }

  async _loadImgInto(url, el, ph, maLogoType = null) {
    url = this._imageUrl(url);
    if (!url) {
      if (maLogoType) this._loadMaLogo(el, maLogoType); else el.innerHTML = ph;
      return;
    }
    if (this._imgCache[url]) {
      if (el.isConnected) {
        el.innerHTML = '';
        el.style.backgroundImage = `url("${this._imgCache[url]}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      }
      return;
    }
    // Use a hidden img to load/verify the URL, then apply as background-image.
    // background-image never triggers the iOS native image callout/save sheet.
    const img = document.createElement('img');
    img.style.cssText = 'position:absolute;width:0;height:0;opacity:0;pointer-events:none;';
    img.onload = () => {
      this._imgCache[url] = url;
      if (el.isConnected) {
        el.innerHTML = '';
        el.style.backgroundImage = `url("${url}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
      }
    };
    img.onerror = () => {
      if (!el.isConnected) return;
      if (maLogoType) this._loadMaLogo(el, maLogoType); else el.innerHTML = ph;
    };
    img.src = url;
    if (el.isConnected) el.appendChild(img);
  }

  _hydrateImages() {
    // Load MA logo into placeholder elements that support it
    const logoEls = this._scroll().querySelectorAll('[data-ma-logo]');
    logoEls.forEach(el => {
      const type = el.dataset.maLogo;
      delete el.dataset.maLogo;
      this._loadMaLogo(el, type);
    });
    const els = this._scroll().querySelectorAll('[data-img]'); if (!els.length) return;
    if (!this._imgObserver) {
      this._imgObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target; this._imgObserver.unobserve(el);
          const url = el.dataset.img;
          const type = el.dataset.placeholderType;
          const useMaLogo = type && type !== 'track' && type !== 'artist';
          delete el.dataset.img; delete el.dataset.placeholderType;
          this._loadImgInto(url, el, this._placeholder(type || 'album'), useMaLogo ? type : null);
        });
      }, { root: this._scroll(), rootMargin: '100px' });
    }
    els.forEach(el => this._imgObserver.observe(el));
  }

  async _callService(service, data) {
    return this._hass.connection.sendMessagePromise({ type:'call_service', domain:'music_assistant', service, service_data:{ config_entry_id:this._config.config_entry_id, ...(service==='get_library'&&this._config.ma_username?{username:this._config.ma_username}:{}), ...data }, return_response:true });
  }
  async _fetchLibrary(mediaType, orderBy, limit, favoritesOnly=false) {
    const data={media_type:mediaType,order_by:orderBy,limit}; if(favoritesOnly) data.favorite=true;
    const res=await this._callService('get_library',data); if(!res) return [];
    const r=res.response??res; return r.items??(Array.isArray(r)?r:[]);
  }
  async _getLibrary(mediaType, orderBy='sort_name', limit=500, favoritesOnly=false) {
    const key=`${mediaType}:${orderBy}:${limit}:${favoritesOnly}`;
    const cached=this._libCache[key]; if(cached&&(Date.now()-cached.ts<this._libCacheTTL)) return cached.items;
    const data={media_type:mediaType,order_by:orderBy,limit}; if(favoritesOnly) data.favorite=true;
    const res=await this._callService('get_library',data); if(!res) return [];
    const r=res.response??res; const items=r.items??(Array.isArray(r)?r:[]);
    this._libCache[key]={items,ts:Date.now()}; return items;
  }
  // One page of the library. get_library supports offset, so views can be
  // loaded a batch at a time instead of one big capped request.
  async _fetchLibraryPage(mediaType, orderBy, limit, offset, favoritesOnly=false) {
    const data={media_type:mediaType,order_by:orderBy,limit,offset}; if(favoritesOnly) data.favorite=true;
    const res=await this._callService('get_library',data); if(!res) return [];
    const r=res.response??res; return r.items??(Array.isArray(r)?r:[]);
  }

  // ── FAVOURITES SORT ───────────────────────────────────────────
  // Config: favourites_sort = alpha (default) | last_played | most_played | least_played
  // Sorting is done by MA, so a limit of N gives the true top N. Items with no plays are
  // still included (they sort last for last_played / most_played, first for least_played).
  _favSortMode() {
    const m=this._config.favourites_sort;
    return ['alpha','last_played','most_played','least_played'].includes(m)?m:'alpha';
  }
  _favOrderBy() {
    return {alpha:'sort_name',last_played:'last_played_desc',most_played:'play_count_desc',least_played:'play_count'}[this._favSortMode()];
  }
  _radioFavOnly() { return this._config.radio_favourites_only!==false; }
  async _getFavourites(mediaType, limit, favOnly=true) {
    const orderBy=this._favOrderBy();
    if(orderBy==='sort_name') return this._getLibrary(mediaType,'sort_name',limit,favOnly);
    try { return await this._getLibrary(mediaType,orderBy,limit,favOnly); }
    catch(e) { console.warn('[MA Card] favourites sort "'+orderBy+'" failed for '+mediaType+', using A-Z:',e.message); }
    return this._getLibrary(mediaType,'sort_name',limit,favOnly);
  }

  // ── LAZY LOADING ──────────────────────────────────────────────
  _pageSize() { const n=parseInt(this._config.page_size,10); return n>=10?Math.min(n,500):48; }
  _lazyStop() {
    if(this._lazyObs){this._lazyObs.disconnect();this._lazyObs=null;}
    if(this._lazy){this._lazy.gone=true;this._lazy=null;}
  }
  // Fills the (single) .section currently in the scroll area a batch at a time.
  //   items      array already in memory (may be empty; may be a shared cache array)
  //   render     (item, index) => html
  //   fetchMore  optional async (items) => {items, done}; called once everything in
  //              memory has been rendered and the list isn't known to be complete
  //   done       true if there is nothing further to fetch
  //   onDone     optional callback when the list is known to be complete
  _mountLazy({items, render, fetchMore=null, done=true, onDone=null}) {
    this._lazyStop();
    const secs=this._scroll().querySelectorAll('.section'); const section=secs[secs.length-1]; if(!section) return;
    const wrap=section.lastElementChild; if(!wrap) return;
    const badge=section.querySelector('.sec-count');
    const st={items, rendered:0, done:done||!fetchMore, gone:false, pending:null, size:this._pageSize()};
    this._lazy=st;
    const sentinel=document.createElement('div'); sentinel.className='lazy-sentinel';
    const spin=()=>{ sentinel.innerHTML='<div class="spinner"></div>'; };
    spin(); section.appendChild(sentinel);
    const updateBadge=()=>{ if(badge) badge.textContent=st.items.length+(st.done?'':'+'); };
    const finish=()=>{
      if(this._lazyObs&&this._lazy===st){this._lazyObs.disconnect();this._lazyObs=null;}
      sentinel.remove(); updateBadge(); if(onDone) onDone();
    };
    const renderChunk=()=>{
      const slice=st.items.slice(st.rendered,st.rendered+st.size);
      if(!slice.length) return;
      wrap.insertAdjacentHTML('beforeend',slice.map((it,i)=>render(it,st.rendered+i)).join(''));
      st.rendered+=slice.length;
      this._hydrateImages(); this._highlightNowPlaying();
    };
    const fetchOnce=()=>{
      if(st.pending) return st.pending;
      st.pending=(async()=>{
        try {
          const r=await fetchMore(st.items); if(st.gone) return;
          if(r&&r.items&&r.items.length) st.items.push(...r.items);
          if(!r||r.done||!(r.items&&r.items.length)) st.done=true;
        } finally { st.pending=null; }
      })();
      return st.pending;
    };
    // Used by Play all / Shuffle all so they cover the whole list, not just what's loaded.
    st.loadAll=async()=>{ while(!st.done&&!st.gone) await fetchOnce(); };
    // Used by Back navigation: make sure at least n items are loaded and rendered so a saved scroll offset is reachable.
    st.restoreTo=async(n)=>{
      while(st.items.length<n&&!st.done&&!st.gone) await fetchOnce();
      while(!st.gone&&st.rendered<n&&st.rendered<st.items.length) renderChunk();
      updateBadge();
      if(st.rendered>=st.items.length&&st.done&&!st.gone) finish();
    };
    const next=async()=>{
      if(st.gone||st.busy) return;
      if(st.rendered<st.items.length) renderChunk();
      else if(!st.done){
        st.busy=true;
        try { await fetchOnce(); if(st.gone) return; renderChunk(); }
        catch(e) {
          console.warn('[MA Card] load more failed:',e);
          if(st.gone) return;
          sentinel.innerHTML='<button class="retry-btn">Couldn\u2019t load more \u2014 tap to retry</button>';
          sentinel.firstChild.addEventListener('click',()=>{ spin(); st.busy=false; next(); });
          return;
        } finally { st.busy=false; }
      }
      updateBadge();
      if(st.rendered>=st.items.length&&st.done){ finish(); return; }
      // If the sentinel is still on screen the observer won't fire again, so re-arm it.
      if(this._lazyObs&&this._lazy===st){ this._lazyObs.unobserve(sentinel); this._lazyObs.observe(sentinel); }
    };
    this._lazyObs=new IntersectionObserver(entries=>{ if(entries.some(e=>e.isIntersecting)) next(); },{root:this._scroll(),rootMargin:'400px'});
    renderChunk(); updateBadge();
    if(st.rendered>=st.items.length&&st.done){ finish(); return; }
    this._lazyObs.observe(sentinel);
  }

  async _search(query, limit=20, libraryOnly=false) {
    const media_type=['album','artist','track','radio','playlist'];
    if(this._config.show_podcasts) media_type.push('podcast');
    if(this._config.show_audiobooks) media_type.push('audiobook');
    const res=await this._callService('search',{name:query,media_type,limit,...(libraryOnly?{library_only:true}:{})});
    return res?.response??res??{};
  }
  async _playMedia(uri, mediaType, enqueue='play') {
    if(!this._selectedPlayer){alert('Select a player first');return;}
    // Still on the "any media_player" fallback list (MA players haven't appeared yet):
    // music_assistant.play_media would silently do nothing, so tell the user instead.
    if(this._playersAreFallback){this._toast('Waiting for Music Assistant players\u2026');return;}
    // One play request at a time: casting can take seconds, and extra taps used to queue
    // more play_media calls that all fired later (and couldn't be cancelled).
    if(!this._playBegin(uri)) return;
    try { await this._playMediaSend(uri,mediaType,enqueue); }
    catch(e) { console.warn('[MA Card] play failed:',e); this._toast(`Couldn\u2019t start playback: ${e?.message||e}`); }
    finally { this._playEnd(); }
  }
  async _playMediaSend(uri, mediaType, enqueue) {
    const isShuffle    = enqueue === 'shuffle';
    const isShuffleAdd = enqueue === 'shuffle_add';
    const isRadio      = enqueue === 'radio'; // endless mix based on the item (MA radio mode)
    const isPlayNow    = enqueue === 'play' || isShuffle || isRadio;
    // Clear queue before "play now" / "shuffle now" via HA service —
    // works both locally and remotely (Nabu Casa), unlike the direct MA WS.
    if(isPlayNow) {
      try { await this._hass.callService('media_player','clear_playlist',{entity_id:this._selectedPlayer}); }
      catch(e) { console.warn('[MA Card] clear_playlist failed:', e); }
    }
    if(isShuffle || isShuffleAdd) {
      await this._hass.callService('media_player','shuffle_set',{entity_id:this._selectedPlayer,shuffle:true});
    }
    // Preserve correct enqueue value for each action:
    // play/shuffle → 'play', next → 'next', add/shuffle_add → 'add'
    const maEnqueue = (enqueue === 'add' || isShuffleAdd) ? 'add' : enqueue === 'next' ? 'next' : 'play';
    await this._hass.callService('music_assistant','play_media',{entity_id:this._selectedPlayer,media_id:uri,media_type:mediaType||'album',enqueue:maEnqueue,...(isRadio?{radio_mode:true}:{})});
    this._lastNpKey='';
  }

  // ── PLAY IN-FLIGHT GUARD ──────────────────────────────────────
  // While a play request is in flight (e.g. a Cast group connecting) further play requests are
  // dropped, and the tapped tile shows a pending state straight away. A watchdog releases the
  // guard if a call never resolves, so a tile can't get stuck.
  _playBegin(key, maxMs=20000) {
    if(this._playBusy){
      if(key!==this._playBusy.key) this._toast('Still starting playback\u2026');
      return false;
    }
    this._playBusy={key,timer:setTimeout(()=>this._playEnd(),maxMs)};
    this._applyPending();
    return true;
  }
  _playEnd() {
    if(!this._playBusy) return;
    clearTimeout(this._playBusy.timer); this._playBusy=null;
    this._applyPending();
  }
  _applyPending() {
    const key=this._playBusy?.key;
    this._scroll()?.querySelectorAll('.album-card,.artist-card,.track-row').forEach(el=>{
      el.classList.toggle('play-pending',!!key&&el.dataset.uri===key);
    });
  }

  // ── MA WEBSOCKET ──────────────────────────────────────────────
  async _waitForWS() {
    if(this._wsReady) return true; if(!this._ws) return false;
    await new Promise(resolve=>{
      const check=setInterval(()=>{if(this._wsReady){clearInterval(check);resolve();}},200);
      setTimeout(()=>{clearInterval(check);resolve();},5000);
    });
    return this._wsReady;
  }
  // Resolve the add-on route using the same authenticated Supervisor API as HA.
  // Never fall back to the LAN URL when ingress fails.
  async _prepareMA() {
    if (!this._config.ma_addon_slug) {
      const url = new URL(this._directMaUrl, location.origin);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
        throw new Error('MA Server URL must be an HTTP(S) address without credentials.');
      }
      if (location.protocol === 'https:' && url.protocol !== 'https:') {
        throw new Error('Use ma_addon_slug for the MA add-on, or an HTTPS MA Server URL. Direct HTTP from an HTTPS dashboard is blocked.');
      }
      this._maUrl = url.href.replace(/\/$/, '');
      return;
    }
    const generation = this._maGeneration;
    const info = await this._supervisor(`/addons/${this._config.ma_addon_slug}/info`);
    if (generation !== this._maGeneration) throw new Error('MA configuration changed; reconnecting.');
    if (!info.ingress || !info.ingress_entry || info.state !== 'started') {
      throw new Error('Music Assistant add-on must be running with ingress enabled. Check ma_addon_slug.');
    }
    const url = new URL(info.ingress_entry, location.origin);
    if (url.origin !== location.origin || !/^\/api\/hassio_ingress\/[^/]+\/?$/.test(url.pathname)
        || url.search || url.hash || url.username || url.password) {
      throw new Error('Supervisor returned an unexpected ingress URL.');
    }
    await this._ensureIngressSession();
    if (generation !== this._maGeneration) throw new Error('MA configuration changed; reconnecting.');
    this._maUrl = url.href.replace(/\/$/, '');
    clearInterval(this._ingressTimer);
    this._ingressTimer = setInterval(() => {
      this._ensureIngressSession().catch(() => {
        this._stopMA();
        this._err(new Error('Music Assistant ingress session could not be renewed. Reload the dashboard to reconnect.'));
      });
    }, 5 * 60 * 1000);
  }
  _supervisor(endpoint, method = 'get', data) {
    return this._hass.callWS({type: 'supervisor/api', endpoint, method, ...(data ? {data} : {})});
  }
  async _ensureIngressSession() {
    // HA scopes this cookie to /api/hassio_ingress/, so it cannot be read
    // from a dashboard. Keep our session in memory and renew it like HA does.
    let session = this._ingressSession;
    if (session) {
      try { await this._supervisor('/ingress/validate_session', 'post', {session}); }
      catch (_) { session = null; }
    }
    if (!session) session = (await this._supervisor('/ingress/session', 'post')).session;
    if (!session || !/^[a-zA-Z0-9_-]+$/.test(session)) {
      throw new Error('Unable to create a Music Assistant ingress session.');
    }
    this._ingressSession = session;
    document.cookie = `ingress_session=${session};path=/api/hassio_ingress/;SameSite=Strict${location.protocol === 'https:' ? ';Secure' : ''}`;
  }
  _imageUrl(value) {
    if (!value || typeof value !== 'string') return null;
    try {
      const url = new URL(value, location.origin);
      if (!['http:', 'https:'].includes(url.protocol)) return null;
      if (this._config.ma_addon_slug && this._maUrl) {
        // MA service responses can contain LAN URLs even when the socket uses ingress.
        const direct = this._directMaUrl ? new URL(this._directMaUrl, location.origin) : null;
        if ((direct && url.origin === direct.origin) || /^\/imageproxy(?:\/|$)/.test(url.pathname)) {
          return this._maUrl + url.pathname + url.search;
        }
        // Let MA fetch insecure external artwork server-side, never the browser.
        if (url.protocol === 'http:' && location.protocol === 'https:') {
          return `${this._maUrl}/imageproxy?path=${encodeURIComponent(url.href)}&provider=url&size=256&fmt=jpeg`;
        }
      }
      if (location.protocol === 'https:' && url.protocol !== 'https:') return null;
      return url.href;
    } catch (_) { return null; }
  }
  _stopMA() {
    this._maGeneration = (this._maGeneration || 0) + 1;
    clearTimeout(this._wsRetryTimer); clearTimeout(this._wsAuthTimer);
    clearInterval(this._ingressTimer);
    if (this._ws) { this._ws.onclose = null; this._ws.close(); this._ws = null; }
    this._wsReady = false;
    this._rejectPendingMA('MA connection closed');
  }
  _rejectPendingMA(message) {
    for (const pending of Object.values(this._wsPending)) {
      clearTimeout(pending.timer); pending.reject(new Error(message));
    }
    this._wsPending = {};
  }
  _connectMA() {
    if (!this._maToken || !this._maUrl || !this.isConnected || this._ws) return;
    const url = new URL(this._maUrl + '/ws');
    if (location.protocol === 'https:' && url.protocol !== 'https:') return;
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(url.href);
    this._ws = ws; this._wsReady = false;
    this._wsAuthTimer = setTimeout(() => ws.close(), 15000);
    ws.onmessage = e => {
      if (this._ws !== ws) return;
      let msg;
      try { msg = JSON.parse(e.data); } catch (_) { return; }
      if (msg.server_version && !msg.message_id) {
        ws.send(JSON.stringify({message_id: 'auth', command: 'auth', args: {token: this._maToken}}));
        return;
      }
      if (msg.message_id === 'auth') {
        clearTimeout(this._wsAuthTimer);
        if (msg.result?.authenticated) {
          this._wsReady = true;
          // Refresh whenever auth completes, including slow starts and reconnects.
          if (this._view === 'home') this._renderHome();
        } else {
          this._stopMA();
          this._err(new Error('Music Assistant rejected the access token. Check ma_token.'));
        }
        return;
      }
      const pending = this._wsPending[msg.message_id];
      if (pending) {
        if (msg.error_code) {
          delete this._wsPending[msg.message_id]; clearTimeout(pending.timer);
          pending.reject(new Error(msg.details || 'MA error ' + msg.error_code));
        } else if (msg.partial || pending.parts) {
          pending.parts = (pending.parts || []).concat(msg.result || []);
          if (!msg.partial) {
            delete this._wsPending[msg.message_id]; clearTimeout(pending.timer);
            pending.resolve(pending.parts);
          }
        } else {
          delete this._wsPending[msg.message_id]; clearTimeout(pending.timer);
          pending.resolve(msg.result);
        }
      }
    };
    ws.onerror = () => { if (this._ws === ws) this._wsReady = false; };
    ws.onclose = () => {
      if (this._ws !== ws) return;
      this._ws = null; this._wsReady = false;
      clearTimeout(this._wsAuthTimer); this._rejectPendingMA('MA connection lost');
      this._wsRetryTimer = setTimeout(async () => {
        if (!this.isConnected) return;
        try { await this._prepareMA(); this._connectMA(); }
        catch (_) { this._err(new Error('Music Assistant connection failed. Check the add-on and reload the dashboard.')); }
      }, 10000);
    };
  }
  _wsSend(command, args = {}) {
    return new Promise((resolve, reject) => {
      if (!this._ws || !this._wsReady) { reject(new Error('MA WS not ready')); return; }
      const id = String(++this._wsMsgId);
      const timer = setTimeout(() => {
        delete this._wsPending[id]; reject(new Error('MA WS timeout'));
      }, 10000);
      this._wsPending[id] = {resolve, reject, timer};
      try { this._ws.send(JSON.stringify({message_id: id, command, args})); }
      catch (e) { delete this._wsPending[id]; clearTimeout(timer); reject(e); }
    });
  }
  async _fetchRecentlyAdded(limit=20) {
    if(!this._maToken) return [];
    if(!await this._waitForWS()) return [];
    try { const r=await this._wsSend('music/albums/library_items',{order_by:'timestamp_added_desc',limit}); return r?.items??(Array.isArray(r)?r:[]); }
    catch(e){console.warn('[MA Card] recently_added failed:',e.message);return[];}
  }
  async _fetchRecentlyPlayed(limit=20) {
    if(!this._maToken) return [];
    if(!await this._waitForWS()) return [];
    try {
      const items=await this._wsSend('music/recently_played_items',{limit,media_types:['album','artist','playlist']});
      const seen=new Set(); return(Array.isArray(items)?items:[]).filter(i=>{const key=i.uri||i.name;if(seen.has(key))return false;seen.add(key);return true;});
    } catch(e){console.warn('[MA Card] recently_played failed:',e.message);return[];}
  }
  // "Up Next" for podcasts \u2014 checks each favourited podcast (not a single
  // shared endpoint) for its most recent non-fully-played episode, so it
  // naturally covers both "continue this" and "new episode available".
  // Confirmed against real data: episodes carry fully_played, resume_position_ms,
  // duration (seconds), metadata.release_date, and a podcast{name,...} parent ref.
  // Cost note: this is N+1 (one WS call per favourited podcast, run in parallel),
  // capped by `limit` \u2014 keep that reasonable if you follow a lot of shows.
  async _fetchPodcastNextUp(limit=10) {
    if(!this._maToken) return [];
    if(!await this._waitForWS()) return [];
    try {
      const podcasts=await this._getLibrary('podcast','sort_name',limit,true);
      if(!podcasts.length) return [];
      const perPodcast=await Promise.allSettled(podcasts.map(async p=>{
        const parsed=this._parseUri(p.uri);
        if(!parsed) return null;
        const episodes=await this._wsSend('music/podcasts/podcast_episodes',{item_id:parsed.item_id,provider_instance_id_or_domain:parsed.provider});
        const list=Array.isArray(episodes)?episodes:(episodes?.items??[]);
        const unplayed=list.filter(e=>e.fully_played!==true)
          .sort((a,b)=>new Date(a.metadata?.release_date||0)-new Date(b.metadata?.release_date||0));
        return unplayed[0]||null;
      }));
      return perPodcast.map(r=>r.value).filter(Boolean)
        .sort((a,b)=>new Date(b.metadata?.release_date||0)-new Date(a.metadata?.release_date||0));
    } catch(e){console.warn('[MA Card] podcast next-up failed:',e.message);return[];}
  }
  async _fetchInProgress(limit=50) {
    if(!this._maToken) return [];
    if(!await this._waitForWS()) return [];
    try {
      const items=await this._wsSend('music/in_progress_items',{limit});
      const list=Array.isArray(items)?items:(items?.items??[]);
      if(list.length) console.debug('[MA Card] in_progress_items sample item (check media_type / resume-position field names here):',list[0]);
      return list;
    } catch(e){console.warn('[MA Card] in_progress_items failed:',e.message);return[];}
  }

  // ── FAVOURITES ────────────────────────────────────────────────
  // Fetch an item from MA. The type-specific getter goes first: it copes with
  // provider URIs (e.g. itunes_podcasts://podcast/123) and returns the library
  // copy when there is one. item_by_uri is the fallback.
  async _lookupItem(uri, type) {
    const parsed=this._parseUri(uri);
    if(parsed) {
      try {
        const item=await this._wsSend(`music/${type}s/get_${type}`,{item_id:parsed.item_id,provider_instance_id_or_domain:parsed.provider});
        if(item) return item;
      } catch(e) { /* fall through to item_by_uri */ }
    }
    return this._wsSend('music/item_by_uri',{uri});
  }
  // Current favourite flag from MA: true/false, or null if MA doesn't report
  // one (= not favouritable) or the lookup fails.
  async _resolveFavState(uri, type) {
    if(!await this._waitForWS()) return null;
    try {
      const item=await this._lookupItem(uri,type);
      return typeof item?.favorite==='boolean' ? item.favorite : null;
    } catch(e){ return null; }
  }
  // MA removes favourites by library item id, not URI. Library URIs
  // (library://album/50) carry it directly; for provider URIs, ask MA and
  // use its library mapping.
  async _libraryItemId(uri, type) {
    const parsed=this._parseUri(uri);
    if(parsed?.provider==='library') return parsed.item_id;
    const item=await this._lookupItem(uri,type);
    if(item?.provider==='library') return item.item_id;
    const mapping=(item?.provider_mappings||[]).find(m=>m.provider_domain==='library'||m.provider_instance==='library');
    if(mapping?.item_id) return mapping.item_id;
    throw new Error('This item isn\u2019t in your library, so there\u2019s no favourite to remove.');
  }
  async _toggleFavourite(uri, type, name, isFav) {
    try {
      if(!await this._waitForWS()) throw new Error('Favourites need the MA access token (ma_token) and a working MA connection.');
      if(isFav) {
        const libraryId=await this._libraryItemId(uri,type);
        await this._wsSend('music/favorites/remove_item',{media_type:type,library_item_id:libraryId});
      } else {
        await this._wsSend('music/favorites/add_item',{item:uri});
      }
      // Don't re-render: drop cached lists so the next view change / search
      // fetches fresh data, and keep the cards already on screen in sync so
      // their right-click menu shows the right option.
      this._libCache={};
      this._setFavState(uri,!isFav);
      this._toast(isFav?`Removed "${name}" from favourites`:`Added "${name}" to favourites`);
    } catch(e) {
      console.warn('[MA Card] favourite toggle failed:',e);
      this._toast(`Couldn\u2019t ${isFav?'remove from':'add to'} favourites: ${e.message}`);
    }
  }
  _setFavState(uri, isFav) {
    this._scroll().querySelectorAll('[data-uri]').forEach(el=>{ if(el.dataset.uri===uri) el.dataset.fav=isFav?'1':'0'; });
  }
  _toast(text) {
    const card=this.shadowRoot.querySelector('.card'); if(!card) return;
    card.querySelector('.toast')?.remove();
    const t=document.createElement('div'); t.className='toast'; t.textContent=text;
    card.appendChild(t);
    setTimeout(()=>t.remove(),2500);
  }

  // ── PLAYERS ───────────────────────────────────────────────────
  _loadPlayers() {
    const sel=this._$('playerSel'); let entities=[];
    if(this._config.players?.length) entities=this._config.players.map(eid=>this._hass.states[eid]).filter(Boolean);
    if(!entities.length) entities=Object.values(this._hass.states).filter(e=>{if(!e.entity_id.startsWith('media_player.'))return false;const a=e.attributes;return a.app_id==='music_assistant'||a.mass_player_type||a.active_queue;});
    // Last resort: any media_player. Flag it so playback can be guarded until
    // real MA players appear (at which point _playersStale() triggers a rebuild).
    let usedFallback=false;
    if(!entities.length){
      entities=Object.values(this._hass.states).filter(e=>e.entity_id.startsWith('media_player.'));
      usedFallback=entities.length>0;
    }
    this._playersAreFallback=usedFallback;
    this._players=entities;
    sel.innerHTML=entities.length?entities.map(e=>`<option value="${e.entity_id}">${this._esc(e.attributes.friendly_name||e.entity_id)}</option>`).join(''):'<option value="">No players found</option>';
    if(entities.length){
      const keep=entities.find(e=>e.entity_id===this._selectedPlayer);
      this._selectPlayer(keep?keep.entity_id:entities[0].entity_id, false);
    }
    this._autoFollow();
  }

  // ── PLAYER SELECTION / AUTO-FOLLOW ────────────────────────────
  // manual=true marks a user choice, which blocks auto-follow for
  // manual_hold_minutes (0 = until reload).
  _selectPlayer(id, manual) {
    if(!id) return;
    const changed = id !== this._selectedPlayer;
    this._selectedPlayer = id;
    const sel = this._$('playerSel'); if(sel) sel.value = id;
    if(manual) this._manualAt = Date.now();
    if(changed) {
      this._lastNpKey = ''; this._maQueueState = null;
      this._reloadQueue();
      this._updateNowPlaying();
    }
  }
  _manualActive() {
    if(!this._manualAt) return false;
    const raw = this._config.manual_hold_minutes;
    let mins = (raw === undefined || raw === null || raw === '') ? 5 : Number(raw);
    if(!(mins >= 0)) mins = 5;
    if(mins === 0) return true;
    if(Date.now() - this._manualAt < mins * 60000) return true;
    this._manualAt = 0; return false;
  }
  _playerAreaId(entityId) {
    const h = this._hass; const ent = h.entities?.[entityId];
    if(ent?.area_id) return ent.area_id;
    const dev = ent?.device_id ? h.devices?.[ent.device_id] : null;
    return dev?.area_id || null;
  }
  _matchArea(value) {
    if(!value) return null;
    const s = String(value).trim().toLowerCase(); const areas = this._hass.areas || {};
    if(!Object.keys(areas).length) return s;
    if(areas[s]) return s;
    for(const [id, a] of Object.entries(areas)) if((a.name||'').toLowerCase() === s) return id;
    return null;
  }
  // The area of the device running this dashboard. In order: `area` config,
  // ?area= in the URL, then Browser Mod's browser ID (matched against its entities).
  _findAppArea() {
    const h = this._hass;
    let explicit = this._config.area;
    if(!explicit) { try { explicit = new URLSearchParams(location.search).get('area'); } catch(_) {} }
    if(explicit) return this._matchArea(explicit);
    const bid = window.browser_mod?.browserID;
    if(bid && h.entities) {
      const slug = String(bid).toLowerCase().replace(/[^a-z0-9]+/g, '_');
      for(const e of Object.values(h.entities)) {
        if(!e.entity_id || !e.entity_id.includes(slug)) continue;
        const area = e.area_id || (e.device_id ? h.devices?.[e.device_id]?.area_id : null);
        if(area) return area;
      }
    }
    return null;
  }
  _appAreaId() {
    if(!this._hass) return null;
    if(this._areaTs && Date.now() - this._areaTs < 60000) return this._areaId;
    this._areaTs = Date.now(); this._areaId = this._findAppArea();
    return this._areaId;
  }
  // A sync group is represented once: key = group leader (first of group_members).
  _groupInfo(id, ids) {
    const gm = this._hass.states[id]?.attributes?.group_members;
    if(Array.isArray(gm) && gm.length > 1) {
      const key = gm[0];
      const rep = ids.includes(key) ? key : (gm.find(m => ids.includes(m)) || id);
      return { key, rep, members: gm };
    }
    return { key: id, rep: id, members: [id] };
  }
  _playingGroups() {
  const h = this._hass, ids = this._players.map(p => p.entity_id);
  const isGroup = id => h.states[id]?.attributes?.mass_player_type === 'group';
  // Groups first, everything else keeps its original order
  const ordered = [...ids.filter(isGroup), ...ids.filter(id => !isGroup(id))];
  const covered = new Set(), seen = new Set(), out = [];
  ordered.forEach(id => {
    if (h.states[id]?.state !== 'playing' || covered.has(id)) return;
    const gm = h.states[id].attributes.group_members || [];
    const g = isGroup(id)
      ? { key: id, rep: id, members: [id, ...gm] }   // the group itself is the one we select
      : this._groupInfo(id, ids);                    // non-MA grouping behaves as before
    if (seen.has(g.key)) return;
    seen.add(g.key);
    g.members.forEach(m => covered.add(m));
    out.push(g);
  });
  return out;
}
  _autoTarget() {
    const h = this._hass, ids = this._players.map(p => p.entity_id);
    if(!ids.length) return null;
    const area = this._config.use_app_area === false ? null : this._appAreaId();
    const inArea = list => !!area && list.some(id => this._playerAreaId(id) === area);
    const playing = this._playingGroups();
    if(playing.length) return (playing.find(g => inArea(g.members)) || playing[0]).rep;
    // Nothing playing: stay on a paused player so it can be resumed.
    const cur = this._selectedPlayer;
    if(cur && h.states[cur]?.state === 'paused') return cur;
    if(area) { const a = ids.find(id => inArea([id])); if(a) return a; }
    const def = this._config.default_player;
    if(def && ids.includes(def)) return def;
    return ids[0];
  }
  _autoFollow() {
    if(!this._hass) return;
    if(this._players.length && this._config.auto_follow !== false && !this._manualActive()) {
      const target = this._autoTarget();
      if(target && target !== this._selectedPlayer) this._selectPlayer(target, false);
    }
    this._updatePlayingStrip();
  }
  _updatePlayingStrip() {
    const el = this._$('playingStrip'); if(!el || !this._hass) return;
    const h = this._hass;
    // The selected player (or its sync group) is already shown in the player bar, so leave it out.
    const groups = this._config.show_all_playing_players === false ? [] :
      this._playingGroups().filter(g => !g.members.includes(this._selectedPlayer) && g.rep !== this._selectedPlayer);
    const items = groups.map(g => {
      const st = h.states[g.key] || h.states[g.rep];
      const a = st?.attributes || {};
      return {
        rep: g.rep,
        name: (h.states[g.rep]?.attributes.friendly_name || g.rep) + (g.members.length > 1 ? ` +${g.members.length - 1}` : ''),
        art: this._imageUrl(a.entity_picture_local || a.entity_picture) || '',
        track: [a.media_title, a.media_artist].filter(Boolean).join(' \u2013 '),
        sel: g.members.includes(this._selectedPlayer),
      };
    });
    const key = JSON.stringify(items);
    if(key === this._lastStripKey) return;
    this._lastStripKey = key;
    el.style.display = items.length ? '' : 'none';
    el.replaceChildren(...items.map(it => {
      const row = document.createElement('div');
      row.className = 'pl-item' + (it.sel ? ' selected' : '');
      row.dataset.entity = it.rep; row.title = it.name;
      const art = document.createElement('div'); art.className = 'pl-art';
      if(it.art) art.style.backgroundImage = `url("${it.art.replace(/"/g, '%22')}")`;
      else art.textContent = '\u266A';
      const info = document.createElement('div'); info.className = 'pl-info';
      const n = document.createElement('div'); n.className = 'pl-name'; n.textContent = it.name;
      info.appendChild(n);
      if(it.track) { const t = document.createElement('div'); t.className = 'pl-track'; t.textContent = it.track; info.appendChild(t); }
      row.append(art, info);
      return row;
    }));
  }

  _nav(view,btn) {
    this._view=view;
    this.shadowRoot.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
    if(btn) btn.classList.add('active');
    this._$('searchInp').value=''; this._$('searchClear').classList.remove('visible');
    clearTimeout(this._searchTimer); this._navStack = [];
    if(this._imgObserver) this._imgObserver.disconnect();
    if(this._queueVisible) this._hideQueue();
    this._renderView(view);
  }
  _renderView(view) {
    this._curScreen = () => this._renderView(view);
    switch(view){
      case 'home':return this._renderHome(); case 'radio':return this._renderRadio();
      case 'albums':return this._renderAlbums(); case 'artists':return this._renderArtists();
      case 'tracks':return this._renderTracks(); case 'playlists':return this._renderPlaylists();
      case 'podcasts':return this._renderPodcasts(); case 'audiobooks':return this._renderAudiobooks();
      case 'queue':return this._renderQueue();
    }
  }

  async _renderGlobalSearch(q) {
    this._curScreen = () => this._renderGlobalSearch(q);
    this._loading();
    try {
      const res=await this._search(q,50);
      const albums=res.albums??[],artists=res.artists??[],tracks=res.tracks??[],radio=res.radio??[],playlists=res.playlists??[];
      const podcasts=res.podcasts??[],audiobooks=res.audiobooks??[];
      const sectionDefs = {
        albums:     albums.length     ? this._section('Albums',albums.map(a=>this._albumCardHtml(a)).join(''),'album-grid',albums.length,this._sectionActions(albums)) : '',
        artists:    artists.length    ? this._section('Artists',artists.map(a=>this._artistCardHtml(a)).join(''),'artist-grid') : '',
        tracks:     tracks.length     ? this._section('Tracks',tracks.map((t,i)=>this._trackRowHtml(t,i+1)).join(''),'track-list',tracks.length,this._sectionActions(tracks)) : '',
        playlists:  playlists.length  ? this._section('Playlists',playlists.map(a=>this._albumCardHtml(a,'playlist')).join(''),'album-grid',playlists.length,this._sectionActions(playlists)) : '',
        podcasts:   podcasts.length   ? this._section('Podcasts',podcasts.map(a=>this._albumCardHtml(a,'podcast')).join(''),'album-grid',podcasts.length,this._sectionActions(podcasts)) : '',
        audiobooks: audiobooks.length ? this._section('Audiobooks',audiobooks.map(a=>this._albumCardHtml(a,'audiobook')).join(''),'album-grid',audiobooks.length,this._sectionActions(audiobooks)) : '',
        radio:      radio.length      ? this._section('Radio',radio.map(a=>this._radioCardHtml(a)).join(''),'radio-grid') : '',
      };
      const hasResults = albums.length||artists.length||tracks.length||radio.length||playlists.length||podcasts.length||audiobooks.length;
      const order = resolveOrder(this._config.search_order, DEFAULT_SEARCH_ORDER, SEARCH_ORDER_LABELS);
      const html = hasResults
        ? `<div class="section"><div class="sec-hdr"><span class="sec-title">Search: ${this._esc(q)}</span></div></div>` + order.map(k=>sectionDefs[k]||'').join('')
        : `<div class="state-box">No results for "${this._esc(q)}"</div>`;
      this._scroll().innerHTML=html; this._hydrateImages(); this._attachClickHandler();
    } catch(e){this._err(e,()=>this._renderGlobalSearch(q));}
  }

  async _renderHome() {
    this._loading();
    try {
      const sec=this._config.home_sections||{};
      const wantAudiobookContinue=this._config.show_audiobooks&&(sec.continue_audiobooks??10);
      const wantPodcastNextUp=this._config.show_podcasts&&(sec.continue_podcasts??10);
      const results=await Promise.allSettled([
        (sec.favourite_playlists??0) ? this._getFavourites('playlist',sec.favourite_playlists) : Promise.resolve([]),
        (sec.favourite_albums??0)    ? this._getFavourites('album',sec.favourite_albums)                       : Promise.resolve([]),
        (sec.favourite_artists??0)   ? this._getFavourites('artist',sec.favourite_artists)                     : Promise.resolve([]),
        (sec.favourite_tracks??0)    ? this._getFavourites('track',sec.favourite_tracks)                       : Promise.resolve([]),
        (sec.radio??50)              ? this._getFavourites('radio',sec.radio??50,this._radioFavOnly())            : Promise.resolve([]),
        (sec.recently_played??20)    ? this._fetchRecentlyPlayed(sec.recently_played??20)                    : Promise.resolve([]),
        (sec.recently_added??20)     ? this._fetchRecentlyAdded(sec.recently_added??20)                     : Promise.resolve([]),
        (sec.discover??20)           ? this._fetchLibrary('album','random',sec.discover??20)                 : Promise.resolve([]),
        wantAudiobookContinue        ? this._fetchInProgress(50)                                             : Promise.resolve([]),
        wantPodcastNextUp            ? this._fetchPodcastNextUp(sec.continue_podcasts??10)                   : Promise.resolve([]),
      ]);
      const [favPlaylists,favAlbums,favArtists,favTracks,radio,recentlyPlayed,recentAlbums,random,inProgress,podcastNextUp]=results.map(r=>r.value??[]);
      const continueAudiobooks=this._config.show_audiobooks?inProgress.filter(i=>i.media_type==='audiobook').slice(0,sec.continue_audiobooks??10):[];
      const continuePodcasts=this._config.show_podcasts?podcastNextUp:[];
      const sectionDefs = {
        continue_podcasts:   continuePodcasts.length   ? this._section('Up Next \u2013 Podcasts',continuePodcasts.map(a=>this._inProgressCardHtml(a)).join(''),'album-grid',continuePodcasts.length) : '',
        continue_audiobooks: continueAudiobooks.length ? this._section('Continue Listening \u2013 Audiobooks',continueAudiobooks.map(a=>this._inProgressCardHtml(a)).join(''),'album-grid',continueAudiobooks.length) : '',
        favourite_playlists: favPlaylists.length   ? this._section('Favourite Playlists',favPlaylists.map(a=>this._albumCardHtml(a,'playlist')).join(''),'album-grid',favPlaylists.length,this._sectionActions(favPlaylists)) : '',
        favourite_albums:    favAlbums.length      ? this._section('Favourite Albums',favAlbums.map(a=>this._albumCardHtml(a)).join(''),'album-grid',favAlbums.length,this._sectionActions(favAlbums)) : '',
        favourite_artists:   favArtists.length     ? this._section('Favourite Artists',favArtists.map(a=>this._artistCardHtml(a)).join(''),'artist-grid',favArtists.length) : '',
        favourite_tracks:    favTracks.length      ? this._section('Favourite Tracks',favTracks.map((t,i)=>this._trackRowHtml(t,i+1)).join(''),'track-list',favTracks.length,this._sectionActions(favTracks)) : '',
        radio:               radio.length          ? this._section('Radio Stations',radio.map(a=>this._radioCardHtml(a)).join(''),'radio-grid') : '',
        recently_played:     recentlyPlayed.length ? this._section('Recently Played',recentlyPlayed.map(a=>this._maItemCardHtml(a)).join(''),'album-grid') : '',
        recently_added:      recentAlbums.length   ? this._section('Recently Added',recentAlbums.map(a=>this._maItemCardHtml(a)).join(''),'album-grid') : '',
        discover:            random.length         ? this._section('Discover',random.map(a=>this._albumCardHtml(a)).join(''),'album-grid') : '',
      };
      const order = resolveOrder(this._config.home_order, DEFAULT_HOME_ORDER, HOME_ORDER_LABELS);
      const html = order.map(k=>sectionDefs[k]||'').join('');
      this._scroll().innerHTML=html||'<div class="state-box">No content found</div>';
      this._hydrateImages(); this._attachClickHandler(); this._highlightNowPlaying();
    } catch(e){this._err(e,()=>this._renderHome());}
  }

  // Paged library view: loads one batch up front, then more as the user scrolls.
  // Loaded pages are cached (same TTL as _getLibrary) so going back is instant.
  async _renderLibraryList({title,mediaType,wrapClass,cardFn,favoritesOnly=false,orderBy='sort_name',retry}) {
    const size=this._pageSize();
    const key=`${mediaType}:${orderBy}:${favoritesOnly}:paged:${size}`;
    let entry=this._libCache[key];
    if(entry&&Date.now()-entry.ts>=this._libCacheTTL) entry=null;
    if(entry) this._lazyStop(); else this._loading();
    try {
      if(!entry) {
        const page=await this._fetchLibraryPage(mediaType,orderBy,size,0,favoritesOnly);
        entry={items:page,offset:page.length,done:page.length<size,ts:Date.now()};
        this._libCache[key]=entry;
      }
      this._scroll().innerHTML=this._section(title,'',wrapClass,entry.items.length);
      this._attachClickHandler();
      this._mountLazy({
        items:entry.items, done:entry.done,
        render:(it,i)=>cardFn(it,i),
        fetchMore:async()=>{
          const page=await this._fetchLibraryPage(mediaType,orderBy,size,entry.offset,favoritesOnly);
          entry.offset+=page.length;
          const seen=new Set(entry.items.map(i=>i.uri));
          const fresh=page.filter(i=>!seen.has(i.uri));
          // Short page or nothing new (e.g. offset ignored) means we've reached the end.
          entry.done=page.length<size||!fresh.length;
          return {items:fresh,done:entry.done};
        },
        onDone:()=>{ entry.done=true; }
      });
    } catch(e){ this._err(e,retry); }
  }
  async _renderAlbums() { return this._renderLibraryList({title:'All Albums',mediaType:'album',wrapClass:'album-grid',cardFn:a=>this._albumCardHtml(a),retry:()=>this._renderAlbums()}); }
  async _renderArtists() { return this._renderLibraryList({title:'All Artists',mediaType:'artist',wrapClass:'artist-grid',cardFn:a=>this._artistCardHtml(a),retry:()=>this._renderArtists()}); }
  async _renderArtistDetail(artistName,artUrl,uri) {
    this._curScreen = () => this._renderArtistDetail(artistName,artUrl,uri);
    this._loading();
    try {
      let albums=null;
      // Preferred: ask MA directly (full list, no search cap). A library artist (library://artist/N)
      // only reliably returns library items, so we also query every streaming-provider mapping of
      // the artist (Qobuz, Spotify, ...) with in_library_only:false and merge the results.
      const parsed=this._parseUri(uri);
      let artistTracks=[];
      if(parsed&&await this._waitForWS()){
        const refs=await this._artistProviderRefs(parsed);
        const call=async(cmd,ref)=>{
          try {
            const r=await this._wsSend(cmd,{item_id:ref.item_id,provider_instance_id_or_domain:ref.provider,in_library_only:false});
            return Array.isArray(r)?r:(r?.items??[]);
          } catch(e) { console.warn(`[MA Card] ${cmd} failed for ${ref.provider}:`,e.message); return null; }
        };
        const [albumSets,trackSets]=await Promise.all([
          Promise.all(refs.map(r=>call('music/artists/artist_albums',r))),
          Promise.all(refs.map(r=>call('music/artists/artist_tracks',r)))
        ]);
        const okAlbums=albumSets.filter(Boolean);
        if(okAlbums.length){
          // Library copies come first, so they win when the same album also exists on a provider.
          const seen=new Set(), seenName=new Set();
          albums=[];
          for(const a of okAlbums.flat()){
            const nk=`${String(a.name||'').toLowerCase()}|${String(a.version||'').toLowerCase()}|${a.year||''}`;
            if((a.uri&&seen.has(a.uri))||seenName.has(nk)) continue;
            if(a.uri) seen.add(a.uri); seenName.add(nk); albums.push(a);
          }
        }
        {
          const seen=new Set(), seenName=new Set(), out=[];
          for(const t of trackSets.filter(Boolean).flat()){
            const nk=`${String(t.name||'').toLowerCase()}|${String(t.version||'').toLowerCase()}|${String(t.album?.name||'').toLowerCase()}`;
            if((t.uri&&seen.has(t.uri))||seenName.has(nk)) continue;
            if(t.uri) seen.add(t.uri); seenName.add(nk); out.push(t);
          }
          artistTracks=out.slice(0,50);
        }
      }
      // Some providers (e.g. Qobuz) expose no artist track list to MA, so artist_tracks can come back
      // nearly empty. Top up from a provider-wide search, keeping only tracks by this artist.
      if(artistTracks.length<50){
        try {
          const res=await this._search(artistName,50,false);
          const want=String(artistName).trim().toLowerCase();
          const byArtist=(res.tracks??[]).filter(t=>(t.artists||[]).some(a=>String(a.name||'').trim().toLowerCase()===want));
          const seen=new Set(artistTracks.map(t=>t.uri)), seenName=new Set(artistTracks.map(t=>`${String(t.name||'').toLowerCase()}|${String(t.version||'').toLowerCase()}|${String(t.album?.name||'').toLowerCase()}`));
          for(const t of byArtist){
            const nk=`${String(t.name||'').toLowerCase()}|${String(t.version||'').toLowerCase()}|${String(t.album?.name||'').toLowerCase()}`;
            if((t.uri&&seen.has(t.uri))||seenName.has(nk)) continue;
            if(t.uri) seen.add(t.uri); seenName.add(nk); artistTracks.push(t);
          }
          artistTracks=artistTracks.slice(0,50);
        } catch(e) { console.warn('[MA Card] artist track search top-up failed:',e.message); }
      }
      // Fallback (no ma_token / lookup failed): search across providers, with a much larger limit.
      if(!albums){
        const res=await this._search(artistName,100,false);
        albums=(res.albums??[]).filter(a=>this._artistName(a).toLowerCase().includes(artistName.toLowerCase()));
      }
      albums=this._sortArtistAlbums(albums);
      const ph=this._placeholder('artist');
      const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="artist"`:'';
      this._scroll().innerHTML=`<div class="artist-hdr"><div class="artist-hero" ${artAttrs}>${ph}</div><div class="artist-info"><div class="artist-detail-name">${this._esc(artistName)}</div><div class="artist-btns"><button class="artist-detail-back" data-action="back">&#x2190; Back</button>${uri?`<button class="artist-radio-btn" data-action="artist-radio" data-uri="${this._esc(uri)}" title="Endless mix of this artist and similar music">&#x221E;&#xFE0E; Artist radio</button>`:''}</div><div id="artistBio" data-uri="${this._esc(uri||'')}"></div></div></div>${artistTracks.length?this._section('Tracks',artistTracks.map((t,i)=>this._trackRowHtml(t,i+1)).join(''),'track-list',artistTracks.length,this._sectionActions(artistTracks)):''}${albums.length?this._section('Albums','','album-grid',albums.length):(artistTracks.length?'':'<div class="state-box">No albums found</div>')}`;
      this._hydrateImages(); this._attachClickHandler();
      if(albums.length) this._mountLazy({items:albums,render:a=>this._albumCardHtml(a)});
      this._fillArtistBio(uri);
    } catch(e){this._err(e,()=>this._renderArtistDetail(artistName,artUrl,uri));}
  }
  // Biographies / descriptions can contain HTML (links, <br>): reduce to plain text without running it.
  _plainText(html) {
    if(!html) return '';
    return (new DOMParser().parseFromString(String(html).replace(/<br\s*\/?>/gi,'\n'),'text/html').body.textContent||'').trim();
  }
  // Renders [meta line] [genres] [description with Read more] into el (artist + album pages)
  _mountInfoBlock(el,{meta='',genres=[],text=''}) {
    text=this._plainText(text);
    if(!meta && !text && !genres.length) return;
    el.innerHTML=(meta?`<div class="album-meta">${this._esc(meta)}</div>`:'')
      +(genres.length?`<div class="artist-genres">${this._esc(genres.join(' \u00b7 '))}</div>`:'')
      +(text?`<div class="artist-bio">${this._esc(text)}</div>`:'');
    const bio=el.querySelector('.artist-bio');
    if(bio && text.length>300) {
      bio.classList.add('clamped');
      const more=document.createElement('button'); more.className='artist-bio-more'; more.textContent='Read more';
      more.addEventListener('click',()=>{ const c=bio.classList.toggle('clamped'); more.textContent=c?'Read more':'Show less'; });
      el.appendChild(more);
    }
  }
  // Fills the album's type / year / label, genres and description next to the cover (album pages only)
  async _fillAlbumInfo(uri) {
    const parsed=this._parseUri(uri); if(!parsed||!this._maToken) return;
    try {
      if(!await this._waitForWS()) return;
      const get=async(item_id,provider)=>{ try { return await this._wsSend('music/albums/get_album',{item_id,provider_instance_id_or_domain:provider}); } catch(_) { return null; } };
      const main=await get(parsed.item_id,parsed.provider);
      let desc=main?.metadata?.description||'';
      // The library copy often has no description; streaming-provider copies may (try up to two).
      if(!desc) {
        const maps=(main?.provider_mappings||[]).map(m=>({id:m.item_id,prov:m.provider_instance||m.provider_domain,dom:m.provider_domain}))
          .filter(m=>m.id&&m.prov&&m.prov!=='library'&&m.dom!=='library'&&!(m.prov===parsed.provider&&String(m.id)===String(parsed.item_id))).slice(0,2);
        for(const m of maps){ const a=await get(m.id,m.prov); if(a?.metadata?.description){ desc=a.metadata.description; break; } }
      }
      const el=this._$('albumInfo'); if(!el||el.dataset.uri!==uri) return; // user already left this page
      const md=main?.metadata||{};
      const kind={single:'Single',ep:'EP',compilation:'Compilation',live:'Live',soundtrack:'Soundtrack'}[String(main?.album_type||'').toLowerCase()]||'';
      const date=md.release_date?String(md.release_date).slice(0,10):'';
      const meta=[kind,date||main?.year,md.label].filter(Boolean).join(' \u00b7 ');
      const genres=Array.isArray(md.genres)?md.genres.filter(g=>typeof g==='string'&&g).slice(0,8):[];
      this._mountInfoBlock(el,{meta,genres,text:desc});
    } catch(e) { console.warn('[MA Card] album info failed:',e.message); }
  }
  // Fills the biography / genres next to the artist picture from MA's artist metadata.
  // Runs after the page is drawn, so a slow or missing biography never delays the page.
  async _fillArtistBio(uri) {
    const parsed=this._parseUri(uri); if(!parsed||!this._maToken) return;
    try {
      if(!await this._waitForWS()) return;
      const refs=await this._artistProviderRefs(parsed); // the artist first, then its provider mappings
      let desc='', genres=[];
      for(const r of refs.slice(0,3)) {
        let a; try { a=await this._wsSend('music/artists/get_artist',{item_id:r.item_id,provider_instance_id_or_domain:r.provider}); } catch(_) { continue; }
        const md=a?.metadata||{};
        if(!genres.length && Array.isArray(md.genres)) genres=md.genres.filter(g=>typeof g==='string'&&g).slice(0,8);
        if(md.description) { desc=md.description; break; }
      }
      const el=this._$('artistBio'); if(!el||el.dataset.uri!==uri) return; // user already left this page
      this._mountInfoBlock(el,{genres,text:desc});
    } catch(e) { console.warn('[MA Card] artist biography failed:',e.message); }
  }
  // The artist itself plus every streaming-provider mapping it has, as {item_id, provider} pairs.
  // A library artist only carries library data in its own URI; the provider mappings are what
  // let us reach the rest of the catalogue (e.g. Qobuz) without the artist being in the library.
  async _artistProviderRefs(parsed) {
    const refs=[{item_id:parsed.item_id,provider:parsed.provider}];
    try {
      const artist=await this._wsSend('music/artists/get_artist',{item_id:parsed.item_id,provider_instance_id_or_domain:parsed.provider});
      for(const m of (artist?.provider_mappings||[])){
        const prov=m.provider_instance||m.provider_domain;
        if(!prov||!m.item_id||prov==='library'||m.provider_domain==='library') continue;
        if(refs.some(r=>r.provider===prov&&String(r.item_id)===String(m.item_id))) continue;
        refs.push({item_id:m.item_id,provider:prov});
      }
    } catch(e) { console.warn('[MA Card] get_artist for provider mappings failed:',e.message); }
    return refs;
  }
  // Album order on an artist page (config: artist_album_sort). MA returns these in no
  // particular order, so this can sort them; 'off' (the default) keeps MA's order untouched.
  _sortArtistAlbums(albums) {
    const mode=this._config.artist_album_sort||'off';
    if(mode==='off') return albums;
    const year=a=>parseInt(a.year||(a.metadata?.release_date||'').slice(0,4),10)||0;
    const name=a=>String(a.sort_name||a.name||'');
    const byName=(a,b)=>name(a).localeCompare(name(b),undefined,{sensitivity:'base'});
    const out=[...albums];
    if(mode==='alpha') return out.sort(byName);
    if(mode==='year_asc') // undated albums go last, not first
      return out.sort((a,b)=>{ const ya=year(a),yb=year(b); if(!ya!==!yb) return ya?-1:1; return (ya-yb)||byName(a,b); });
    if(mode==='year_desc') return out.sort((a,b)=>(year(b)-year(a))||byName(a,b)); // undated last
    return albums; // unrecognised value: leave MA's order alone
  }
  // MA URIs look like {provider_instance_id_or_domain}://{media_type}/{item_id}
  // e.g. "library://album/50" or "spotify://playlist/1a2b3c".
  _parseUri(uri) {
    const m=/^([^:]+):\/\/[^/]+\/(.+)$/.exec(uri||'');
    return m?{provider:m[1],item_id:m[2]}:null;
  }
  // "Browse" click action: show an album's or playlist's tracks instead of
  // playing immediately. Requires ma_token (uses the direct MA WebSocket,
  // same as Recently Played/Added) — falls back to playing if unavailable.
  async _renderContentDetail(uri,type,name,artist,artUrl) {
    this._curScreen = () => this._renderContentDetail(uri,type,name,artist,artUrl);
    this._loading();
    try {
      const parsed=this._parseUri(uri);
      if(!parsed) throw new Error('Could not read that item\u2019s URI.');
      if(!await this._waitForWS()){
        console.warn('[MA Card] Browse needs ma_token configured \u2014 playing instead.');
        this._playMedia(uri,type,'play');
        return;
      }
      const command=type==='playlist'?'music/playlists/playlist_tracks':type==='podcast'?'music/podcasts/podcast_episodes':'music/albums/album_tracks';
      const baseArgs={item_id:parsed.item_id,provider_instance_id_or_domain:parsed.provider};
      const toList=r=>Array.isArray(r)?r:(r?.items??[]);
      const tracks=toList(await this._wsSend(command,baseArgs));
      // Playlists are paged by MA (page=0,1,2...); albums and podcasts return everything at once.
      let fetchMore=null, done=true;
      if(type==='playlist'){
        const keyOf=t=>`${t.uri}|${t.position??''}`;
        const seen=new Set(tracks.map(keyOf)); let page=0;
        done=!tracks.length;
        fetchMore=async()=>{
          page++;
          let r;
          try { r=toList(await this._wsSend(command,{...baseArgs,page})); }
          catch(e) { console.warn('[MA Card] playlist paging not available:',e.message); return {items:[],done:true}; }
          const fresh=r.filter(t=>!seen.has(keyOf(t)));
          r.forEach(t=>seen.add(keyOf(t)));
          return {items:fresh,done:!fresh.length};
        };
      }
      const ph=this._placeholder(type);
      const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="${type}"`:'';
      const inAlbum=type==='album';
      this._scroll().innerHTML=`<div class="artist-hdr">
          <div class="a-art-wrap" style="width:90px;height:90px;flex-shrink:0" ${artAttrs}>${ph}</div>
          <div class="artist-info">
            <div class="artist-detail-name">${this._esc(name)}</div>
            ${artist?`<div class="a-artist" style="margin-bottom:${inAlbum&&tracks.length?'2':'8'}px">${this._esc(artist)}</div>`:''}
            ${inAlbum&&tracks.length?`<div class="album-stats">${this._albumStats(tracks)}</div>`:''}
            <div class="artist-btns"><button class="artist-detail-back" data-action="back">&#x2190; Back</button></div>
            ${inAlbum?`<div id="albumInfo" data-uri="${this._esc(uri)}"></div>`:''}
          </div>
        </div>
        ${tracks.length?this._section('Tracks','','track-list',tracks.length,this._sectionActions(tracks,!!fetchMore)):'<div class="state-box">No tracks found</div>'}`;
      this._hydrateImages(); this._attachClickHandler();
      if(tracks.length) this._mountLazy({items:tracks,done,fetchMore,render:(t,i)=>this._trackRowHtml(t,i+1,inAlbum,type==='podcast')});
      if(inAlbum) this._fillAlbumInfo(uri);
    } catch(e){this._err(e,()=>this._renderContentDetail(uri,type,name,artist,artUrl));}
  }
  // "12 tracks · 48 min" for an album's track list
  _albumStats(tracks) {
    const total=tracks.reduce((n,t)=>n+(+t.duration||0),0), mins=Math.round(total/60);
    const dur=!total?'':mins>=60?`${Math.floor(mins/60)} hr${mins%60?` ${mins%60} min`:''}`:`${Math.max(1,mins)} min`;
    return [`${tracks.length} track${tracks.length===1?'':'s'}`,dur].filter(Boolean).join(' \u00b7 ');
  }
  async _renderTracks() { return this._renderLibraryList({title:'All Tracks',mediaType:'track',wrapClass:'track-list',cardFn:(t,i)=>this._trackRowHtml(t,i+1),retry:()=>this._renderTracks()}); }
  async _renderPlaylists() { return this._renderLibraryList({title:'Playlists',mediaType:'playlist',wrapClass:'album-grid',cardFn:a=>this._albumCardHtml(a,'playlist'),retry:()=>this._renderPlaylists()}); }
  async _renderPodcasts() { return this._renderLibraryList({title:'Podcasts',mediaType:'podcast',wrapClass:'album-grid',cardFn:a=>this._albumCardHtml(a,'podcast'),retry:()=>this._renderPodcasts()}); }
  async _renderAudiobooks() { return this._renderLibraryList({title:'Audiobooks',mediaType:'audiobook',wrapClass:'album-grid',cardFn:a=>this._albumCardHtml(a,'audiobook'),retry:()=>this._renderAudiobooks()}); }
  async _renderRadio() { return this._renderLibraryList({title:'Radio Stations',mediaType:'radio',wrapClass:'radio-grid',cardFn:a=>this._radioCardHtml(a),favoritesOnly:this._radioFavOnly(),orderBy:this._favOrderBy(),retry:()=>this._renderRadio()}); }

  async _playAll(items,shuffle) {
    if(!items.length||!this._selectedPlayer){if(!this._selectedPlayer)alert('Select a player first');return;}
    // Same guard as _playMedia: don't fire music_assistant.play_media at a non-MA fallback player.
    if(this._playersAreFallback){this._toast('Waiting for Music Assistant players\u2026');return;}
    if(!this._playBegin('__play_all__',120000)) return;
    this._toast('Starting playback\u2026');
    try { await this._playAllSend(items,shuffle); }
    catch(e) { console.warn('[MA Card] play all failed:',e); this._toast(`Couldn\u2019t start playback: ${e?.message||e}`); }
    finally { this._playEnd(); }
  }
  async _playAllSend(items,shuffle) {
    // Clear the existing queue first (same as "Play now" / "Shuffle now"), otherwise the new
    // items are appended after whatever was already queued and the old album plays on.
    try { await this._hass.callService('media_player','clear_playlist',{entity_id:this._selectedPlayer}); }
    catch(e) { console.warn('[MA Card] clear_playlist failed:', e); }
    if(shuffle) await this._hass.callService('media_player','shuffle_set',{entity_id:this._selectedPlayer,shuffle:true});
    await this._hass.callService('music_assistant','play_media',{entity_id:this._selectedPlayer,media_id:items[0].uri,media_type:items[0].media_type||'album',enqueue:'play'});
    for(let i=1;i<items.length;i++) await this._hass.callService('music_assistant','play_media',{entity_id:this._selectedPlayer,media_id:items[i].uri,media_type:items[i].media_type||'album',enqueue:'add'});
    this._lastNpKey='';
  }
  _sectionActions(items, lazy=false) {
    if(!items.length) return '';
    const encoded=this._esc(JSON.stringify(items.map(i=>({uri:i.uri,media_type:i.media_type||'album'}))));
    const lz=lazy?' data-lazy="1"':'';
    return `<button class="sec-btn" data-action="play-all" data-items="${encoded}"${lz}>&#x25B6;&#xFE0E; Play all</button><button class="sec-btn" data-action="shuffle-all" data-items="${encoded}"${lz}>&#x21C4;&#xFE0E; Shuffle all</button>`;
  }
  _section(title,inner,wrapClass,count,actions) {
    const badge=count!==undefined?`<span class="sec-count">${count}</span>`:'';
    const actHtml=actions?`<div class="sec-actions">${actions}</div>`:'';
    return `<div class="section"><div class="sec-hdr"><span class="sec-title">${title}</span>${badge}${actHtml}</div><div class="${wrapClass}">${inner}</div></div>`;
  }

  // ── CARD HTML BUILDERS ────────────────────────────────────────
  // data-* attributes that let the right-click menu jump to an item's artist(s) / album
  _gotoAttrs(item, withAlbum) {
    let out='';
    const artists=(item?.artists||[]).filter(a=>a&&a.uri&&a.name).slice(0,4).map(a=>({uri:a.uri,name:a.name}));
    if(artists.length) out+=` data-artists="${this._esc(JSON.stringify(artists))}"`;
    if(withAlbum&&item?.album?.uri) {
      const al=item.album;
      out+=` data-album-uri="${this._esc(al.uri)}" data-album-name="${this._esc(al.name||'')}" data-album-artist="${this._esc(this._artistName(al)||this._artistName(item))}" data-album-art="${this._esc(this._artUrl(al)||this._artUrl(item)||'')}"`;
    }
    return out;
  }
  _albumCardHtml(item, forceType) {
    const artUrl=this._artUrl(item);
    const mediaType=forceType||item.media_type||'album';
    const ph=this._placeholder(mediaType);
    const useMaLogo = !artUrl && mediaType !== 'track' && mediaType !== 'artist';
    const artAttrs=artUrl
      ? `data-img="${this._esc(artUrl)}" data-placeholder-type="${mediaType}"`
      : (useMaLogo ? `data-ma-logo="${mediaType}"` : '');
    const artist=this._artistName(item),uri=item.uri||'',name=item.name||'';
    return `<div class="album-card" data-uri="${this._esc(uri)}" data-type="${mediaType}" data-name="${this._esc(name)}" data-artist="${this._esc(artist)}" data-art="${this._esc(artUrl||'')}"${this._favAttr(item)}${mediaType==='album'?this._gotoAttrs(item,false):''}>
      <div class="a-art-wrap" ${artAttrs}>${ph}<div class="a-overlay"><div class="play-circle">&#x25B6;&#xFE0E;</div></div><div class="playing-badge">&#x25B6;&#xFE0E; playing</div></div>
      <div class="a-name" title="${this._esc(name)}">${this._esc(name)}</div>
      <div class="a-artist">${this._esc(artist)}</div>
      ${item.year?`<div class="a-year">${item.year}</div>`:''}
    </div>`;
  }

  _maItemArtUrl(item) {
    if(typeof item.image==='string'&&item.image) return this._imageUrl(item.image);
    if(item.image?.proxy_id) return `${this._maUrl}/imageproxy/${item.image.proxy_id}`;
    if(item.image?.path) return `${this._maUrl}/imageproxy?path=${encodeURIComponent(item.image.path)}&provider=${encodeURIComponent(item.image.provider||'')}&size=256&fmt=jpeg`;
    if(item.metadata?.images?.[0]?.proxy_id) return `${this._maUrl}/imageproxy/${item.metadata.images[0].proxy_id}`;
    if(item.metadata?.images?.[0]?.path){const img=item.metadata.images[0];return `${this._maUrl}/imageproxy?path=${encodeURIComponent(img.path)}&provider=${encodeURIComponent(img.provider||'')}&size=256&fmt=jpeg`;}
    return null;
  }
  _maItemCardHtml(item) {
    const mediaType=item.media_type||'album';
    const artUrl=this._maItemArtUrl(item);
    if(mediaType==='artist'){
      // Render like the Artists tab, but with the same uri/type dataset album
      // cards use, so it goes through the unified click/context-menu logic.
      const name=item.name||'',uri=item.uri||'';
      const ph=this._placeholder('artist');
      const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="artist"`:'';
      return `<div class="artist-card" data-uri="${this._esc(uri)}" data-type="artist" data-name="${this._esc(name)}" data-art="${this._esc(artUrl||'')}"${this._favAttr(item)}><div class="ar-img" ${artAttrs}>${ph}</div><div class="ar-name">${this._esc(name)}</div></div>`;
    }
    const ph=this._placeholder(mediaType);
    const useMaLogo = !artUrl && mediaType !== 'track';
    const artAttrs=artUrl
      ? `data-img="${this._esc(artUrl)}" data-placeholder-type="${mediaType}"`
      : (useMaLogo ? `data-ma-logo="${mediaType}"` : '');
    const uri=item.uri||'',name=item.name||'';
    return `<div class="album-card" data-uri="${this._esc(uri)}" data-type="${mediaType}" data-name="${this._esc(name)}" data-artist="${this._esc(this._artistName(item))}" data-art="${this._esc(artUrl||'')}"${this._favAttr(item)}${mediaType==='album'?this._gotoAttrs(item,false):mediaType==='track'?this._gotoAttrs(item,true):''}>
      <div class="a-art-wrap" ${artAttrs}>${ph}<div class="a-overlay"><div class="play-circle">&#x25B6;&#xFE0E;</div></div></div>
      <div class="a-name" title="${this._esc(name)}">${this._esc(name)}</div>
    </div>`;
  }

  // Confirmed against a real MA response: media_type is exactly 'podcast_episode',
  // but items from RSS-based podcast providers (e.g. itunes_podcasts) carry no
  // resume-position or duration fields at all, so no percentage can be shown for
  // those. This stays defensive in case a richer provider (e.g. an audiobook
  // backend with server-side progress sync) includes them.
  _progressPct(item) {
    const pos=item.resume_position_ms??item.position_ms??item.progress_ms;
    const durMs=item.duration_ms??(typeof item.duration==='number'?item.duration*1000:undefined);
    if(typeof pos!=='number'||!durMs) return null;
    return Math.max(0,Math.min(100,Math.round((pos/durMs)*100)));
  }
  _inProgressCardHtml(item) {
    const mediaType=item.media_type||'podcast_episode';
    const artUrl=this._maItemArtUrl(item);
    const phType=mediaType==='audiobook'?'audiobook':'podcast_episode';
    const logoType=mediaType==='audiobook'?'audiobook':'podcast';
    const ph=this._placeholder(phType);
    const useMaLogo=!artUrl;
    const artAttrs=artUrl
      ? `data-img="${this._esc(artUrl)}" data-placeholder-type="${phType}"`
      : (useMaLogo?`data-ma-logo="${logoType}"`:'');
    const uri=item.uri||'',name=item.name||'';
    const parent=item.podcast?.name||item.show?.name||item.audiobook?.name||'';
    const pct=this._progressPct(item);
    // Episodes can't be favourited, but their show can: point the menu at it.
    const pod=mediaType==='podcast_episode'?item.podcast:null;
    const podUri=pod?(pod.uri||(pod.provider&&pod.item_id?`${pod.provider}://podcast/${pod.item_id}`:'')):'';
    const favAttrs=podUri
      ?` data-fav-uri="${this._esc(podUri)}" data-fav-type="podcast" data-fav-name="${this._esc(pod.name||'')}"`
      :this._favAttr(item);
    const progressHtml=pct!=null?`<div style="position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(0,0,0,.4)"><div style="height:100%;width:${pct}%;background:var(--gold)"></div></div>`:'';
    return `<div class="album-card" data-uri="${this._esc(uri)}" data-type="${mediaType}" data-name="${this._esc(name)}" data-artist="" data-art="${this._esc(artUrl||'')}"${favAttrs}>
      <div class="a-art-wrap" ${artAttrs}>${ph}<div class="a-overlay"><div class="play-circle">&#x25B6;&#xFE0E;</div></div>${progressHtml}</div>
      <div class="a-name" title="${this._esc(name)}">${this._esc(name)}</div>
      ${parent?`<div class="a-artist">${this._esc(parent)}</div>`:''}
    </div>`;
  }
  _artistCardHtml(item) {
    const artUrl=this._artUrl(item),name=item.name||'',uri=item.uri||'';
    const ph=this._placeholder('artist');
    const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="artist"`:'';
    return `<div class="artist-card" data-uri="${this._esc(uri)}" data-type="artist" data-name="${this._esc(name)}" data-art="${this._esc(artUrl||'')}"${this._favAttr(item)}><div class="ar-img" ${artAttrs}>${ph}</div><div class="ar-name">${this._esc(name)}</div></div>`;
  }

  _trackRowHtml(item,num,inAlbum,noFav) {
    const artUrl=this._artUrl(item);
    const ph=this._placeholder('track');
    const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="track"`:'';
    const artist=this._artistName(item),meta=inAlbum?artist:[artist,item.album?.name].filter(Boolean).join(' \u00b7 ');
    const uri=item.uri||'',name=item.name||'';
    return `<div class="track-row" data-uri="${this._esc(uri)}" data-type="track" data-name="${this._esc(name)}"${noFav?' data-nofav="1"':this._favAttr(item)}${this._gotoAttrs(item,true)}>
      <div class="tr-num">${num}</div><div class="tr-art" ${artAttrs}>${ph}</div>
      <div class="tr-info"><div class="tr-name">${this._esc(name)}</div>${meta?`<div class="tr-meta">${this._esc(meta)}</div>`:''}</div>
      <div class="tr-dur">${this._fmtDur(item.duration)}</div>
    </div>`;
  }

  _radioCardHtml(item) {
    const artUrl=this._artUrl(item);
    const ph=this._placeholder('radio');
    const artAttrs=artUrl
      ? `data-img="${this._esc(artUrl)}" data-placeholder-type="radio"`
      : `data-ma-logo="radio"`;
    const uri=item.uri||'',name=item.name||'',desc=item.metadata?.description||'';
    return `<div class="album-card" data-uri="${this._esc(uri)}" data-type="radio" data-name="${this._esc(name)}" data-artist="" data-art="${this._esc(artUrl||'')}"${this._favAttr(item)}>
      <div class="a-art-wrap" ${artAttrs}>${ph}<div class="a-overlay"><div class="play-circle">&#x25B6;&#xFE0E;</div></div></div>
      <div class="a-name" title="${this._esc(name)}">${this._esc(name)}</div>
      ${desc?`<div class="a-artist">${this._esc(desc)}</div>`:''}
    </div>`;
  }

  _attachClickHandler() {
    const scroll=this._scroll();
    scroll.removeEventListener('click',this._boundClick);
    scroll.removeEventListener('contextmenu',this._boundCtx);
    scroll.removeEventListener('touchstart',this._boundTouchStart);
    scroll.removeEventListener('touchend',this._boundTouchEnd);
    scroll.removeEventListener('touchmove',this._boundTouchMove);

    this._boundClick = e => this._handleClick(e);
    this._boundCtx   = e => this._handleCtx(e);

    // Long-press for touch devices — fires context menu after 500ms hold
    let _lpTimer = null;
    let _lpMoved = false;
    this._boundTouchStart = e => {
      _lpMoved = false;
      const touch = e.touches[0];
      const target = e.target.closest('.album-card') || e.target.closest('.artist-card') || e.target.closest('.track-row');
      if (!target || !target.dataset.uri) return;
      _lpTimer = setTimeout(() => {
        if (!_lpMoved) {
          this._showCtxMenu(touch.clientX, touch.clientY, target.dataset.uri, target.dataset.type || 'album', target.dataset.name || '', target.dataset.artist || '', target.dataset.art || '', target.dataset);
        }
      }, 500);
    };
    this._boundTouchMove = () => { _lpMoved = true; clearTimeout(_lpTimer); };
    this._boundTouchEnd  = () => { clearTimeout(_lpTimer); };

    scroll.addEventListener('click', this._boundClick);
    scroll.addEventListener('contextmenu', this._boundCtx);
    scroll.addEventListener('touchstart',  this._boundTouchStart, { passive: false });
    scroll.addEventListener('touchmove',   this._boundTouchMove,  { passive: true });
    scroll.addEventListener('touchend',    this._boundTouchEnd,   { passive: true });
  }
  _pushScreen() {
    if(!this._curScreen) return;
    // Remember where the user was in the list so Back can put them there again.
    this._navStack.push({ fn:this._curScreen, top:this._scroll().scrollTop, rendered:this._lazy?this._lazy.rendered:0 });
  }
  async _goBack() {
    const prev = this._navStack.pop();
    if(!prev) { this._renderView(this._view); return; }
    await prev.fn();
    // Re-render as many items as were showing before, then jump back to the old scroll offset.
    if(prev.top>0 && this._lazy && this._lazy.restoreTo) {
      try { await this._lazy.restoreTo(prev.rendered); } catch(e) { console.warn('[MA Card] scroll restore failed:',e); }
      this._scroll().scrollTop = prev.top;
    }
  }
  _handleClick(e) {
    this._dismissCtx();
    const cardEl=e.target.closest('.album-card')||e.target.closest('.artist-card');
    if(cardEl&&cardEl.dataset.uri){
      const action=this._config.click_action||'play';
      const type=cardEl.dataset.type;
      if(action==='browse'){
        if(type==='album'||type==='playlist'||type==='podcast'){
          this._pushScreen();
          this._renderContentDetail(cardEl.dataset.uri,type,cardEl.dataset.name,cardEl.dataset.artist,cardEl.dataset.art);
          return;
        }
        if(type==='artist'){
          this._pushScreen();
          this._renderArtistDetail(cardEl.dataset.name,cardEl.dataset.art,cardEl.dataset.uri);
          return;
        }
      }
      this._playMedia(cardEl.dataset.uri,type,action==='enqueue'?'add':'play');
      return;
    }
    const trackEl=e.target.closest('.track-row'); if(trackEl&&trackEl.dataset.uri){this._playMedia(trackEl.dataset.uri,'track');return;}
    const secBtn=e.target.closest('.sec-btn'); if(secBtn){
      (async()=>{
        let items=JSON.parse(secBtn.dataset.items||'[]');
        // Lazily-loaded lists: finish loading first so "all" really means all.
        if(secBtn.dataset.lazy&&this._lazy){
          try { await this._lazy.loadAll(); } catch(err) { console.warn('[MA Card] loading full list failed:',err); }
          if(this._lazy) items=this._lazy.items.map(i=>({uri:i.uri,media_type:i.media_type||'track'}));
        }
        this._playAll(items,secBtn.dataset.action==='shuffle-all');
      })();
      return;
    }
    const radioEl=e.target.closest('[data-action="artist-radio"]'); if(radioEl){this._toast('Starting artist radio\u2026'); this._playMedia(radioEl.dataset.uri,'artist','radio'); return;}
    const backEl=e.target.closest('[data-action="back"]'); if(backEl){this._goBack();return;}
  }
  _handleCtx(e) {
    const el=e.target.closest('.album-card')||e.target.closest('.artist-card')||e.target.closest('.track-row');
    if(!el||!el.dataset.uri) return; e.preventDefault();
    this._showCtxMenu(e.clientX,e.clientY,el.dataset.uri,el.dataset.type||'album',el.dataset.name||'',el.dataset.artist||'',el.dataset.art||'',el.dataset);
  }
  // Opens an artist page; looks the artist up first (best effort) so the page gets its picture
  async _gotoArtist(a) {
    let art='';
    if(this._wsReady) { try { art=this._artUrl(await this._wsSend('music/item_by_uri',{uri:a.uri}))||''; } catch(_) {} }
    this._renderArtistDetail(a.name,art,a.uri);
  }
  _showCtxMenu(x,y,uri,type,name,artist,artUrl,ds={}) {
    this._dismissCtx();
    const menu=document.createElement('div'); menu.className='ctx-menu';
    const browseLabel=type==='artist'?'Browse albums':type==='podcast'?'Browse episodes':'Browse tracks';
    const browseItem=(type==='album'||type==='playlist'||type==='artist'||type==='podcast')
      ?`<div class="ctx-item" data-browse="1"><span class="ctx-ico">&#x2630;&#xFE0E;</span>${browseLabel}</div>`
      :'';
    const radioItem=type==='artist'?'<div class="ctx-item" data-enqueue="radio"><span class="ctx-ico">&#x221E;&#xFE0E;</span>Artist radio</div>':'';
    menu.innerHTML=`${browseItem}${radioItem}<div class="ctx-item" data-enqueue="play"><span class="ctx-ico">&#x25B6;&#xFE0E;</span>Play now</div>
      <div class="ctx-item" data-enqueue="shuffle"><span class="ctx-ico">&#x21C4;&#xFE0E;</span>Shuffle now</div>
      <div class="ctx-item" data-enqueue="next"><span class="ctx-ico">&#x23ED;&#xFE0E;</span>Play next</div>
      <div class="ctx-item" data-enqueue="add"><span class="ctx-ico">+</span>Add to queue</div>
      <div class="ctx-item" data-enqueue="shuffle_add"><span class="ctx-ico">&#x21C4;&#xFE0E;</span>Shuffle add to queue</div>`;
    // "Go to album" (tracks) and "Go to artist" (tracks + albums; one entry per artist if several).
    // The details normally ride along on the element; items that came without them (e.g. Recently
    // Played / Recently Added) are looked up once the menu is open and the entries appear then.
    let artists=[]; try { artists=JSON.parse(ds.artists||'[]'); } catch(_) {}
    let albumInfo=ds.albumUri?{uri:ds.albumUri,name:ds.albumName||'',artist:ds.albumArtist||'',art:ds.albumArt||''}:null;
    const onItem=(item,e)=>{
      e.stopPropagation();
      if(item.dataset.browse){
        this._pushScreen();
        if(type==='artist') this._renderArtistDetail(name,artUrl,uri);
        else this._renderContentDetail(uri,type,name,artist,artUrl);
      }
      else if(item.dataset.goto==='album'){
        if(albumInfo){ this._pushScreen(); this._renderContentDetail(albumInfo.uri,'album',albumInfo.name,albumInfo.artist,albumInfo.art); }
      }
      else if(item.dataset.goto==='artist'){
        const a=artists[+item.dataset.gi]; if(a){ this._pushScreen(); this._gotoArtist(a); }
      }
      else this._playMedia(uri,type,item.dataset.enqueue);
      this._dismissCtx();
    };
    const wire=el=>el.addEventListener('click',e=>onItem(el,e));
    menu.querySelectorAll('.ctx-item').forEach(wire);
    const renderGoto=()=>{
      menu.querySelectorAll('[data-goto]').forEach(n=>n.remove());
      const goto=[];
      if(type==='track'&&albumInfo) goto.push('<div class="ctx-item" data-goto="album"><span class="ctx-ico">&#x25C9;&#xFE0E;</span>Go to album</div>');
      if(type==='track'||type==='album') artists.forEach((a,i)=>goto.push(`<div class="ctx-item" data-goto="artist" data-gi="${i}"><span class="ctx-ico">&#x266A;&#xFE0E;</span>${artists.length>1?'Go to artist \u00b7 '+this._esc(a.name):'Go to artist'}</div>`));
      if(goto.length) { menu.insertAdjacentHTML('beforeend',goto.join('')); menu.querySelectorAll('[data-goto]').forEach(wire); }
    };
    renderGoto();
    const card=this.shadowRoot.querySelector('.card'); card.appendChild(menu); this._ctxMenu=menu;
    const cardRect=card.getBoundingClientRect(); let mx=x-cardRect.left,my=y-cardRect.top;
    menu.style.cssText=`position:absolute;left:${mx}px;top:${my}px;`;
    // Keep the menu inside the card; re-run after the favourite item is added.
    const fit=()=>{
      const mr=menu.getBoundingClientRect(),cr=card.getBoundingClientRect();
      if(mr.right>cr.right)menu.style.left=Math.max(0,mx-mr.width)+'px';
      if(mr.bottom>cr.bottom)menu.style.top=Math.max(0,my-mr.height)+'px';
    };
    requestAnimationFrame(fit);
    if((type==='track'||type==='album') && uri && this._wsReady && (!artists.length || (type==='track'&&!albumInfo))) {
      this._wsSend('music/item_by_uri',{uri}).then(full=>{
        if(!full||!menu.isConnected) return;
        const arts=(full.artists||[]).filter(a=>a&&a.uri&&a.name).slice(0,4).map(a=>({uri:a.uri,name:a.name}));
        if(arts.length) artists=arts;
        if(type==='track'&&!albumInfo&&full.album?.uri) albumInfo={uri:full.album.uri,name:full.album.name||'',artist:this._artistName(full.album)||this._artistName(full),art:this._artUrl(full.album)||this._artUrl(full)||''};
        renderGoto(); fit();
      }).catch(()=>{});
    }

    // Contextual "Add to / Remove from favourites". Only offered when:
    //  - an MA token is configured (favourites go over the MA websocket),
    //  - the type is one MA can favourite (not e.g. podcast episodes), and
    //  - MA actually reports a favourite state for the item.
    // Podcast episodes in "Up Next" carry their parent podcast's details
    // (data-fav-*), so the menu there acts on the podcast itself.
    const fUri=ds.favUri||uri, fType=ds.favType||type, fName=ds.favName||name;
    if(this._maToken && !ds.nofav && FAVOURITABLE_TYPES.includes(fType)){
      const what=ds.favUri?' podcast':'';
      const addFavItem=isFav=>{
        if(this._ctxMenu!==menu) return; // menu was dismissed / replaced meanwhile
        const el=document.createElement('div'); el.className='ctx-item';
        el.innerHTML=isFav
          ?`<span class="ctx-ico">&#x2665;&#xFE0E;</span>Remove${what} from favourites`
          :`<span class="ctx-ico">&#x2661;&#xFE0E;</span>Add${what} to favourites`;
        el.addEventListener('click',e=>{
          e.stopPropagation();
          this._toggleFavourite(fUri,fType,fName,isFav);
          this._dismissCtx();
        });
        menu.appendChild(el);
        fit();
      };
      const known=ds.favUri?'':(ds.fav||'');
      if(known==='1'||known==='0') addFavItem(known==='1');
      else this._resolveFavState(fUri,fType).then(isFav=>{ if(isFav!==null) addFavItem(isFav); });
    }
  }
  _dismissCtx(){if(this._ctxMenu){this._ctxMenu.remove();this._ctxMenu=null;}}
  _highlightNowPlaying() {
    this._applyPending();
    if(!this._nowPlayingUri) return;
    this._scroll().querySelectorAll('.album-card').forEach(card=>card.classList.toggle('now-playing',card.dataset.uri===this._nowPlayingUri));
  }
  _toggleQueue(){
    if(this._$('queueTab')) return; // the Queue tab is already showing it
    this._$('queuePanel')?this._hideQueue():this._showQueue();
  }
  // Header (now-playing art/title) + empty list. The overlay adds a close button; the tab doesn't.
  _queueShellHtml(withClose) {
    const state=this._hass.states[this._selectedPlayer];
    const artPath=this._imageUrl(state?.attributes.entity_picture_local||state?.attributes.entity_picture);
    const title=state?.attributes.media_title||'Queue',artist=state?.attributes.media_artist||'';
    const queueArtStyle = artPath ? `background-image:url("${artPath}");background-size:cover;background-position:center;` : '';
    const queueArtContent = artPath ? '' : '&#9834;&#xFE0E;';
    return `<div class="queue-header"><div class="queue-art" style="${queueArtStyle}">${queueArtContent}</div><div class="queue-title-wrap"><div class="queue-title" id="qTitle">${this._esc(title)}</div><div class="queue-subtitle" id="qSub">${this._esc(artist)}</div></div>${withClose?'<button class="queue-close" id="qClose">&#x2715;&#xFE0E;</button>':''}</div><div class="queue-scroll" id="qScroll"><div class="state-box"><div class="spinner"></div></div></div>`;
  }
  // Overlay version (opened by tapping the now-playing row)
  async _showQueue() {
    if(!this._selectedPlayer) return; this._queueVisible=true;
    const card=this.shadowRoot.querySelector('.card'); const panel=document.createElement('div');
    panel.className='queue-panel'; panel.id='queuePanel';
    panel.innerHTML=this._queueShellHtml(true);
    card.appendChild(panel); panel.querySelector('#qClose').addEventListener('click',()=>this._hideQueue());
    this._mountQueueActions(panel);
    await this._fillQueue(panel);
  }
  // Main-window version (the "Queue" nav tab)
  async _renderQueue() {
    this._curScreen = () => this._renderQueue();
    this._lazyStop(); if(this._imgObserver) this._imgObserver.disconnect();
    this._queueVisible = true;
    const host = this._scroll();
    if(!this._selectedPlayer || !this._hass) {
      host.innerHTML = '<div class="queue-tab" id="queueTab"><div class="state-box">Select a player to see its queue</div></div>';
      return;
    }
    host.innerHTML = `<div class="queue-tab" id="queueTab">${this._queueShellHtml(false)}</div>`;
    host.scrollTop = 0;
    this._mountQueueActions(host);
    await this._fillQueue(host);
  }
  // Inserts the actions bar (Save as playlist) just above the list inside root
  _mountQueueActions(root) {
    const list = root.querySelector('#qScroll'); if(!list) return;
    const bar = document.createElement('div'); bar.className = 'queue-actions'; bar.id = 'qActions';
    list.before(bar);
    this._queueActionsIdle(bar);
  }
  // "Save as playlist" bar: a button that turns into a name field + Save / Cancel
  _queueActionsIdle(bar) {
    bar.innerHTML = '<button class="retry-btn" id="qSaveBtn">&#x2B; Save queue as playlist</button>';
    bar.querySelector('#qSaveBtn').addEventListener('click', () => this._queueActionsPrompt(bar));
  }
  _queueActionsPrompt(bar) {
    const d = new Date();
    const def = `Queue ${d.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}`;
    bar.innerHTML = '<input class="queue-name-inp" id="qName" type="text" placeholder="Playlist name" /><button class="retry-btn" id="qSaveGo">Save</button><button class="retry-btn secondary" id="qSaveCancel">Cancel</button>';
    const inp = bar.querySelector('#qName'), go = bar.querySelector('#qSaveGo');
    inp.value = def; inp.focus(); inp.select();
    inp.addEventListener('keydown', e => {
      e.stopPropagation(); // don't let HA / the card swallow typing
      if(e.key === 'Enter') go.click();
      if(e.key === 'Escape') this._queueActionsIdle(bar);
    });
    bar.querySelector('#qSaveCancel').addEventListener('click', () => this._queueActionsIdle(bar));
    go.addEventListener('click', async () => {
      const name = inp.value.trim();
      if(!name) { inp.focus(); return; }
      go.disabled = true; go.textContent = 'Saving\u2026'; inp.disabled = true;
      const ok = await this._saveQueueAsPlaylist(name);
      if(bar.isConnected) this._queueActionsIdle(bar);
      if(ok) this._toast(`Saved \u201c${name}\u201d (${ok} tracks)`);
    });
  }
  // Creates a new MA playlist and fills it with every track in the player's queue.
  // Returns the number of tracks saved, or 0 on failure.
  async _saveQueueAsPlaylist(name) {
    try {
      if(!await this._waitForWS()) throw new Error('No Music Assistant connection');
      const queueId=this._hass.states[this._selectedPlayer]?.attributes?.active_queue;
      if(!queueId) throw new Error('No active queue found');
      const total=(await this._wsSend('player_queues/get',{queue_id:queueId}))?.items??0;
      // Page through the whole queue (not just the 200 the list view shows)
      let items=[];
      for(let off=0; off<total; off+=200) {
        const page=await this._wsSend('player_queues/items',{queue_id:queueId,limit:Math.min(200,total-off),offset:off});
        if(!page?.length) break;
        items=items.concat(page);
      }
      const uris=items.map(it=>it.media_item?.uri).filter(Boolean);
      if(!uris.length) throw new Error('Queue has no saveable tracks');
      const pl=await this._wsSend('music/playlists/create_playlist',{name});
      const id=pl?.item_id;
      if(id==null) throw new Error('Playlist was not created');
      await this._wsSend('music/playlists/add_playlist_tracks',{db_playlist_id:id,uris});
      this._libCache={}; // so the Playlists tab picks up the new one
      return uris.length;
    } catch(e) {
      console.warn('[MA Card] save queue as playlist failed:', e);
      this._toast(`Couldn\u2019t save playlist: ${e?.message||e}`);
      return 0;
    }
  }
  // Drag to reorder, using pointer events (mouse + touch) on each row's grip.
  //  - Upcoming tracks: dragging moves them within the queue (player_queues/move_item).
  //  - Already-played tracks: dragging adds a COPY into the queue at the drop position and the
  //    played entry stays in the history. (Music Assistant won't reliably move an item that is
  //    before the current track, so re-queueing is done as "play next" + move.)
  _enableQueueDrag(qScroll, queueId, historyStart) {
    const rowsOf = () => [...qScroll.querySelectorAll('.queue-item')];
    const upcomingOf = () => rowsOf().filter(r => !r.classList.contains('past') && !r.classList.contains('active'));
    qScroll.querySelectorAll('.qi-grip').forEach(grip => {
      // a click on the grip must never trigger the row's "jump to this track"
      grip.addEventListener('click', e => e.stopPropagation());
      grip.addEventListener('pointerdown', down => {
        if(down.button !== undefined && down.button !== 0) return;
        const row = grip.closest('.queue-item');
        if(row.classList.contains('active')) return;
        down.preventDefault();
        const fromPast = row.classList.contains('past');
        const scroller = this._$('queueTab') ? this._scroll() : qScroll;
        const startY = down.clientY, startScroll = scroller.scrollTop;
        const fromIdx = fromPast ? -1 : upcomingOf().indexOf(row);
        let lastY = startY, target = fromIdx, raf = 0, moved = false;
        grip.setPointerCapture(down.pointerId);

        const clearMarks = () => rowsOf().forEach(r => r.classList.remove('drop-before','drop-after'));
        const update = () => {
          const dy = (lastY - startY) + (scroller.scrollTop - startScroll);
          if(Math.abs(dy) > 3) moved = true;
          row.classList.add('dragging');
          row.style.transform = `translateY(${dy}px)`;
          clearMarks();
          const others = upcomingOf().filter(r => r !== row);
          // a played track only counts as "dropped" once it is below the playing row
          const act = qScroll.querySelector('.queue-item.active');
          if(fromPast && act && lastY < act.getBoundingClientRect().bottom) { target = -1; return; }
          target = others.filter(r => { const b = r.getBoundingClientRect(); return b.top + b.height/2 < lastY; }).length;
          if(!others.length) return;
          if(target < others.length) others[target].classList.add('drop-before');
          else others[others.length-1].classList.add('drop-after');
        };
        // auto-scroll when held near the top/bottom edge of the scrolling area
        const loop = () => {
          const sr = scroller.getBoundingClientRect(), edge = 36;
          if(lastY < sr.top + edge) scroller.scrollTop -= Math.ceil((sr.top + edge - lastY) / 4);
          else if(lastY > sr.bottom - edge) scroller.scrollTop += Math.ceil((lastY - (sr.bottom - edge)) / 4);
          update();
          raf = requestAnimationFrame(loop);
        };
        const move = e => { lastY = e.clientY; };
        const finish = async (cancelled) => {
          cancelAnimationFrame(raf);
          grip.removeEventListener('pointermove', move);
          grip.removeEventListener('pointerup', up);
          grip.removeEventListener('pointercancel', cancel);
          try { grip.releasePointerCapture(down.pointerId); } catch(_) {}
          const others = upcomingOf().filter(r => r !== row);
          clearMarks();
          row.classList.remove('dragging'); row.style.transform = '';
          if(cancelled || !moved || target < 0) return;

          if(fromPast) {
            // anchor on the row we were dropped next to, so it works even if the queue shifted
            const before = target < others.length;
            const anchor = before ? others[target] : others[others.length-1];
            await this._requeueTrack(queueId, row, anchor?.dataset.qid, !before);
            return;
          }
          const shift = target - fromIdx;
          if(shift === 0) return;
          // move the row in the DOM straight away, then tell Music Assistant
          if(target < others.length) others[target].before(row); else others[others.length-1].after(row);
          rowsOf().forEach((r, i) => {
            r.dataset.n = String(historyStart + i + 1);
            const num = r.querySelector('.qi-num');
            if(num && !r.classList.contains('active')) num.textContent = r.dataset.n;
          });
          try {
            await this._wsSend('player_queues/move_item', { queue_id: queueId, queue_item_id: row.dataset.qid, pos_shift: shift });
          } catch(err) {
            console.warn('[MA Card] queue move failed:', err);
            this._toast(`Couldn\u2019t move track: ${err?.message||err}`);
            this._reloadQueue(); // put the list back to what MA really has
          }
        };
        const up = () => finish(false);
        const cancel = () => finish(true);
        grip.addEventListener('pointermove', move);
        grip.addEventListener('pointerup', up);
        grip.addEventListener('pointercancel', cancel);
        raf = requestAnimationFrame(loop);
      });
    });
  }
  // Adds a copy of an already-played track to the queue next to the anchor row
  // (before it, or after it when `after` is true).
  async _requeueTrack(queueId, row, anchorQid, after) {
    const uri = row.dataset.uri, name = row.querySelector('.qi-name')?.textContent || 'Track';
    try {
      if(!uri) throw new Error('This track has no URI to re-queue');
      await this._hass.callService('music_assistant','play_media',{entity_id:this._selectedPlayer,media_id:uri,media_type:'track',enqueue:'next'});
      // The copy now sits straight after the playing track; find it and the anchor in the fresh queue
      const q = await this._wsSend('player_queues/get',{queue_id:queueId});
      const start = (q?.current_index ?? 0) + 1;
      const fresh = await this._wsSend('player_queues/items',{queue_id:queueId,limit:200,offset:start});
      const j = fresh?.findIndex(it => String(it.queue_item_id) === String(anchorQid)) ?? -1;
      const copy = fresh?.[0];
      if(copy && copy.media_item?.uri === uri && j > 0) {
        const shift = after ? j : j - 1;
        if(shift !== 0) await this._wsSend('player_queues/move_item',{queue_id:queueId,queue_item_id:copy.queue_item_id,pos_shift:shift});
      }
      this._toast(`Added \u201c${name}\u201d to the queue`);
    } catch(err) {
      console.warn('[MA Card] re-queue failed:', err);
      this._toast(`Couldn\u2019t re-queue track: ${err?.message||err}`);
    }
    this._reloadQueue();
  }
  // Re-render whichever queue UI is currently showing (player changed, track jumped, etc.)
  _reloadQueue() {
    if(this._$('queueTab')) { this._renderQueue(); return; }
    if(this._$('queuePanel')) { this._hideQueue(); this._showQueue(); }
  }
  _centerQueueRow(el) {
    if(!el) return;
    if(this._$('queueTab')) {
      const sc=this._scroll(), r=el.getBoundingClientRect(), sr=sc.getBoundingClientRect();
      sc.scrollTo({top: sc.scrollTop + (r.top - sr.top) - sc.clientHeight/2 + r.height/2, behavior:'smooth'});
    } else el.scrollIntoView({block:'center',behavior:'smooth'});
  }
  // Loads the queue items into the #qScroll found inside root (overlay panel or main scroller)
  async _fillQueue(root) {
    const state=this._hass.states[this._selectedPlayer];
    const artist=state?.attributes.media_artist||'';
    try {
      if(!await this._waitForWS()) throw new Error('Queue view needs the MA access token (ma_token) configured, and a working MA connection (ingress or HTTPS).');
      const queueId=this._hass.states[this._selectedPlayer]?.attributes?.active_queue;
      if(!queueId) throw new Error('No active queue found');
      const queueState=await this._wsSend('player_queues/get',{queue_id:queueId});
      const currentIndex=queueState?.current_index??0,totalItems=queueState?.items??0;
      const historyStart=Math.max(0,currentIndex-3);
      const queueItems=await this._wsSend('player_queues/items',{queue_id:queueId,limit:Math.min(200,totalItems-historyStart),offset:historyStart});
      const subEl=root.querySelector('#qSub'); if(subEl)subEl.textContent=`${artist?artist+' \u00b7 ':''}${totalItems} tracks`;
      const qScroll=root.querySelector('#qScroll');
      if(!qScroll) return; // view was replaced while loading
      if(!queueItems?.length){qScroll.innerHTML='<div class="state-box">Queue is empty</div>';return;}
      // Identify the playing row by its queue_item_id (reliable under shuffle / after
      // reordering), falling back to the list position implied by current_index.
      const currentId=queueState?.current_item?.queue_item_id;
      let curPos=currentId?queueItems.findIndex(it=>it.queue_item_id===currentId):-1;
      if(curPos<0) curPos=currentIndex-historyStart;
      this._updateQueueHeader(queueState?.current_item);
      qScroll.innerHTML=queueItems.map((item,i)=>{
        const img=item.image;
        const artUrl=img?(img.proxy_id?`${this._maUrl}/imageproxy/${img.proxy_id}`:`${this._maUrl}/imageproxy?path=${encodeURIComponent(img.path)}&provider=${encodeURIComponent(img.provider)}&size=80&fmt=jpeg`):null;
        const artAttrs=artUrl?`data-img="${this._esc(artUrl)}" data-placeholder-type="track"`:'';
        const trackPh=this._placeholder('track');
        const isActive=i===curPos,isPast=i<curPos;
        return `<div class="queue-item${isActive?' active':''}${isPast?' past':''}" data-qid="${this._esc(String(item.queue_item_id??''))}" data-uri="${this._esc(item.media_item?.uri||'')}" data-n="${historyStart+i+1}"><div class="qi-num">${isActive?'&#x25B6;&#xFE0E;':historyStart+i+1}</div><div class="qi-art" ${artAttrs}>${trackPh}</div><div class="qi-info"><div class="qi-name">${this._esc(item.media_item?.name||item.name||'')}</div>${item.media_item?.artists?.[0]?.name?`<div class="qi-artist">${this._esc(item.media_item.artists[0].name)}</div>`:''}</div><div class="qi-dur">${this._fmtDur(item.duration)}</div>${i!==curPos?'<div class="qi-grip" title="'+(i<curPos?'Drag back into the queue':'Drag to reorder')+'"></div>':''}</div>`;
      }).join('');
      qScroll.querySelectorAll('[data-img]').forEach(el=>{
        const url=el.dataset.img,type=el.dataset.placeholderType,ph=type?this._placeholder(type):this._placeholder('track');
        delete el.dataset.img;delete el.dataset.placeholderType;
        this._loadImgInto(url,el,ph);
      });
      setTimeout(()=>this._centerQueueRow(qScroll.querySelector('.queue-item.active')),100);

      // Play a track out of sequence: click any queue row to jump playback to it.
      let jumping = false;
      qScroll.querySelectorAll('.queue-item').forEach((el, i) => {
        const item = queueItems[i];
        if (!item) return;
        if (i === curPos) { el.style.cursor = 'default'; return; }
        el.addEventListener('click', () => {
          if (jumping) return;
          jumping = true;
          this._wsSend('player_queues/play_index', { queue_id: queueId, index: item.queue_item_id })
            .then(() => this._wsSend('player_queues/get', { queue_id: queueId }))
            .then(q => {
              // play_index leaves an idle queue idle; start playback if needed
              if (q?.state !== 'playing') return this._wsSend('player_queues/play', { queue_id: queueId });
            })
            .then(() => {
              this._lastNpKey = '';
              this._updateNowPlaying();
              setTimeout(() => {
                if (!this._queueVisible) return; // user closed the panel / left the tab meanwhile
                this._reloadQueue();
              }, 1200);
            })
            .catch(e => {
              console.warn('[MA Card] queue jump failed:', e);
              this._toast(`Couldn\u2019t jump to track: ${e.message}`);
            })
            .finally(() => { jumping = false; });
        });
      });
      this._enableQueueDrag(qScroll, queueId, historyStart);
    } catch(e){const qs=root.querySelector('#qScroll');if(qs)qs.innerHTML=`<div class="state-box"><div class="err-txt">${this._esc(e.message)}</div></div>`;}
  }
  _hideQueue(){this._queueVisible=false;const p=this.shadowRoot.getElementById('queuePanel');if(p)p.remove();}
  async _clearQueue() {
    if(!this._selectedPlayer) return;
    try { await this._hass.callService('media_player','clear_playlist',{entity_id:this._selectedPlayer}); }
    catch(e) { console.warn('[MA Card] clear queue failed:', e); }
  }
  _togglePlay(){if(!this._selectedPlayer)return;const s=this._hass.states[this._selectedPlayer]?.state;this._hass.callService('media_player',s==='playing'?'media_pause':'media_play',{entity_id:this._selectedPlayer});}
  _playerCmd(cmd){if(!this._selectedPlayer)return;this._hass.callService('media_player',cmd==='previous'?'media_previous_track':'media_next_track',{entity_id:this._selectedPlayer});}
  _toggleShuffle(){if(!this._selectedPlayer)return;const cur=this._hass.states[this._selectedPlayer]?.attributes.shuffle;this._hass.callService('media_player','shuffle_set',{entity_id:this._selectedPlayer,shuffle:!cur});}
  _toggleRepeat(){if(!this._selectedPlayer)return;const modes=['off','one','all'],cur=this._hass.states[this._selectedPlayer]?.attributes.repeat||'off';this._hass.callService('media_player','repeat_set',{entity_id:this._selectedPlayer,repeat:modes[(modes.indexOf(cur)+1)%modes.length]});}
  // Small "NN%" pop-up shown while the volume slider is being moved
  _showVolToast(pct) {
    const card=this.shadowRoot.querySelector('.card'); if(!card) return;
    let t=this._volToastEl;
    if(!t||!t.isConnected){ t=document.createElement('div'); t.className='vol-toast'; card.appendChild(t); this._volToastEl=t; }
    t.textContent=`${pct}%`;
    t.classList.add('show');
    this._hideVolToastSoon(this._volHeld?4000:1000);
  }
  _hideVolToastSoon(ms) {
    clearTimeout(this._volToastTimer);
    this._volToastTimer=setTimeout(()=>{ if(this._volHeld) return this._hideVolToastSoon(1000); this._volToastEl?.classList.remove('show'); },ms);
  }
  _setVolume(level){if(!this._selectedPlayer)return;this._hass.callService('media_player','volume_set',{entity_id:this._selectedPlayer,volume_level:Math.round(level*100)/100});}
  _toggleMute(){if(!this._selectedPlayer)return;const muted=this._hass.states[this._selectedPlayer]?.attributes.is_volume_muted;this._hass.callService('media_player','volume_mute',{entity_id:this._selectedPlayer,is_volume_muted:!muted});}
  _volColor(pct) {
    if(pct<=50) return '#22cc00';
    if(pct<=75){const t=(pct-50)/25;return `rgb(${Math.round(34+(255-34)*t)},${Math.round(204-(204-100)*t)},0)`;}
    return `rgb(220,${Math.round(100-100*(pct-75)/25)},0)`;
  }
  _startPoll() {
    clearInterval(this._pollTimer); clearInterval(this._progressTimer);
    this._updateNowPlaying();
    this._pollTimer=setInterval(()=>{this._autoFollow();this._updateNowPlaying();},2000);
    this._progressTimer=setInterval(()=>this._tickProgress(),500);
  }
  _tickProgress() {
    if(!this._maQueueState) return;
    const{elapsed_time,elapsed_time_last_updated,state,current_item}=this._maQueueState;
    if(state!=='playing') return; const dur=current_item?.duration||0; if(!dur) return;
    const pos=elapsed_time+(Date.now()/1000-elapsed_time_last_updated);
    const fill=this._$('progressFill'); if(fill)fill.style.width=Math.min(100,(pos/dur)*100)+'%';
  }
  _updateNowPlaying() {
    if(!this._selectedPlayer||!this._hass) return;
    const state=this._hass.states[this._selectedPlayer]; if(!state) return;
    const npKey=`${state.state}:${state.attributes.media_title}:${Math.floor((state.attributes.media_position||0)/5)}:${state.attributes.volume_level}:${state.attributes.shuffle}:${state.attributes.repeat}`;
    if(npKey===this._lastNpKey) return; this._lastNpKey=npKey;
    const isPlaying=state.state==='playing';
    this._$('btnPlay').innerHTML=isPlaying?'&#x23F8;&#xFE0E;':'&#x25B6;&#xFE0E;';
    const shuffleBtn=this._$('btnShuffle'),repeatBtn=this._$('btnRepeat');
    shuffleBtn.classList.toggle('active',!!state.attributes.shuffle);
    const repeat=state.attributes.repeat||'off';
    repeatBtn.classList.toggle('active',repeat!=='off');
    repeatBtn.innerHTML=repeat==='one'?'&#x21BA;&#xFE0E;&sup1;':'&#x21BA;&#xFE0E;';
    repeatBtn.title=`Repeat: ${repeat}`;
    this._$('npTitle').textContent=state.attributes.media_title||'Nothing playing';
    this._$('npArtist').textContent=state.attributes.media_artist||'\u2014';
    const artPath=this._imageUrl(state.attributes.entity_picture_local||state.attributes.entity_picture);
    const artEl=this._$('npArt');
    if(artPath){
      if(artEl.dataset.src!==artPath){
        artEl.dataset.src=artPath;
        artEl.innerHTML='';
        artEl.style.backgroundImage=`url("${artPath}")`;
        artEl.style.backgroundSize='cover';
        artEl.style.backgroundPosition='center';
      }
    } else {
      artEl.dataset.src='';
      artEl.style.backgroundImage='';
      artEl.innerHTML='&#9834;&#xFE0E;';
    }
    const queueId=state.attributes.active_queue;
    if(queueId&&this._wsReady)this._wsSend('player_queues/get',{queue_id:queueId}).then(q=>{this._maQueueState=q;}).catch(()=>{});
    else{const dur=state.attributes.media_duration||0,pos=state.attributes.media_position||0;if(dur)this._$('progressFill').style.width=Math.min(100,(pos/dur)*100)+'%';}
    const vol=state.attributes.volume_level,muted=state.attributes.is_volume_muted;
    if(vol!==undefined){const pct=Math.round(vol*100),slider=this._$('volSlider');slider.value=pct;slider.style.setProperty('--vol-pct',pct+'%');slider.style.setProperty('--vol-color',this._volColor(pct));this._$('volIcon').innerHTML=muted?'&#128263;&#xFE0E;':vol<0.3?'&#128264;&#xFE0E;':vol<0.7?'&#128265;&#xFE0E;':'&#128266;&#xFE0E;';}
    const contentId=state.attributes.media_content_id||'';
    if(contentId!==this._nowPlayingUri){this._nowPlayingUri=contentId;this._highlightNowPlaying();if(this._queueVisible)this._refreshQueueHighlight();}
  }
  // Keep the queue panel header (artwork, title, artist) in sync with what is playing.
  // curItem is the queue's current_item when known; the player state fills any gaps, so the
  // header still gets artwork if the player has no picture at the moment the panel opens.
  _updateQueueHeader(curItem) {
    const root=this.shadowRoot, titleEl=root.getElementById('qTitle'), subEl=root.getElementById('qSub'), artEl=root.querySelector('.queue-art');
    if(!titleEl) return;
    const a=this._hass?.states[this._selectedPlayer]?.attributes||{};
    const media=curItem?.media_item||curItem||null;
    const title=curItem?.name||media?.name||a.media_title||'Queue';
    const artist=this._artistName(media)||a.media_artist||'';
    const art=this._artUrl(curItem)||this._artUrl(media)||this._imageUrl(a.entity_picture_local||a.entity_picture);
    titleEl.textContent=title;
    if(subEl) subEl.textContent=artist;
    if(artEl){
      if(art){ artEl.style.backgroundImage=`url("${art}")`; artEl.style.backgroundSize='cover'; artEl.style.backgroundPosition='center'; artEl.textContent=''; }
      else { artEl.style.backgroundImage=''; artEl.textContent='\u266A\uFE0E'; }
    }
  }
  // Move the active/past markers in the open queue panel to match the live current item.
  async _refreshQueueHighlight() {
    const queueId=this._hass?.states[this._selectedPlayer]?.attributes?.active_queue;
    const qScroll=this.shadowRoot.getElementById('qScroll');
    if(!queueId||!qScroll||!this._wsReady) return;
    try {
      const q=await this._wsSend('player_queues/get',{queue_id:queueId});
      const id=q?.current_item?.queue_item_id; if(id==null||!this._queueVisible) return;
      this._updateQueueHeader(q.current_item);
      const rows=[...qScroll.querySelectorAll('.queue-item')];
      const pos=rows.findIndex(r=>r.dataset.qid===String(id));
      if(pos<0){ this._reloadQueue(); return; } // new track isn't in the loaded window
      rows.forEach((r,i)=>{
        r.classList.toggle('active',i===pos); r.classList.toggle('past',i<pos);
        const num=r.querySelector('.qi-num');
        if(num) num.textContent=i===pos?'\u25B6\uFE0E':String(rows[i].dataset.n||i+1);
      });
      this._centerQueueRow(rows[pos]);
    } catch(e) {}
  }
  connectedCallback() {
    if (this._built && this._hass) {
      document.addEventListener('click', this._boundDismissCtx);
      this._init();
    }
  }
  disconnectedCallback() {
    this._stopMA();
    clearInterval(this._pollTimer);clearInterval(this._progressTimer);clearTimeout(this._searchTimer);
    if(this._imgObserver){this._imgObserver.disconnect();this._imgObserver=null;}
    this._lazyStop();
    if(this._ws){this._ws.onclose=null;this._ws.close();this._ws=null;}
    this._imgCache={};this._libCache={};
    document.removeEventListener('click',this._boundDismissCtx);
  }
  getCardSize(){return 6;}
  static getConfigElement(){return document.createElement('ma-browser-card-editor');}
  static getStubConfig(){return{config_entry_id:'YOUR_MA_CONFIG_ENTRY_ID',ma_url:'http://YOUR_MA_IP:8095'};}
}

customElements.define('ma-browser-card', MABrowserCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type:'ma-browser-card', name:'Music Assistant Media Hub',
  description:'A full-featured Music Assistant media browser and player card.',
  preview:true, documentationURL:'https://github.com/PMizz13/ma-browser-card',
  getEntitySuggestion:(hass,entityId)=>{
    if(entityId.split('.')[0]!=='media_player') return null;
    const state=hass.states[entityId];
    const isMassPlayer=state?.attributes.app_id==='music_assistant'||state?.attributes.mass_player_type||state?.attributes.active_queue;
    if(!isMassPlayer) return null;
    return{label:'Music Assistant Media Hub',config:{type:'custom:ma-browser-card',config_entry_id:'YOUR_MA_CONFIG_ENTRY_ID',ma_url:'http://YOUR_MA_IP:8095'}};
  },
});

// ── UI EDITOR ─────────────────────────────────────────────────────────

const EDITOR_CSS = `
  :host{display:block;font-family:var(--paper-font-body1_-_font-family,sans-serif);}
  .editor{padding:4px 0 16px;}
  .section-title{font-size:11px;font-weight:600;color:var(--secondary-text-color);margin:20px 0 8px;padding-bottom:4px;border-bottom:1px solid var(--divider-color);text-transform:uppercase;letter-spacing:.08em;}
  .field-row{margin-bottom:12px;}
  .field-row label{display:block;font-size:12px;color:var(--secondary-text-color);margin-bottom:4px;}
  .field-row input[type=text],.field-row input[type=password],.field-row select{width:100%;padding:8px 10px;font-size:13px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#000);border:1px solid var(--divider-color,#ccc);border-radius:4px;box-sizing:border-box;font-family:inherit;}
  .field-row input:focus,.field-row select:focus{outline:none;border-color:var(--primary-color,#03a9f4);}
  .field-row .hint{font-size:11px;color:var(--disabled-text-color);margin-top:3px;line-height:1.4;}
  .toggle-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding:4px 0;}
  .toggle-label{font-size:13px;color:var(--primary-text-color);}
  .toggle-hint{font-size:11px;color:var(--disabled-text-color);margin-top:1px;}
  .toggle-switch{position:relative;width:36px;height:20px;flex-shrink:0;}
  .toggle-switch input{opacity:0;width:0;height:0;}
  .toggle-track{position:absolute;inset:0;background:var(--divider-color,#ccc);border-radius:10px;cursor:pointer;transition:background .2s;}
  .toggle-track::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:white;transition:transform .2s;box-shadow:0 1px 3px rgba(0,0,0,.3);}
  .toggle-switch input:checked+.toggle-track{background:var(--primary-color,#03a9f4);}
  .toggle-switch input:checked+.toggle-track::after{transform:translateX(16px);}
  .slider-row{margin-bottom:14px;}
  .slider-header{display:flex;align-items:center;gap:8px;margin-bottom:8px;}
  .slider-label{font-size:13px;color:var(--primary-text-color);flex:1;}
  .slider-unit{font-size:12px;color:var(--secondary-text-color);}
  .slider-number{width:52px;padding:3px 6px;font-size:12px;text-align:center;background:var(--card-background-color,#fff);color:var(--primary-text-color,#000);border:1px solid var(--divider-color,#ccc);border-radius:4px;font-family:inherit;-moz-appearance:textfield;}
  .slider-number::-webkit-inner-spin-button,.slider-number::-webkit-outer-spin-button{-webkit-appearance:none;}
  .slider-number:focus{outline:none;border-color:var(--primary-color,#03a9f4);}
  .slider-hint{font-size:11px;color:var(--disabled-text-color);margin-top:3px;}
  .zero-hint{font-size:11px;color:var(--warning-color,#f4b942);margin-top:3px;}
  .range-wrap{padding:10px 0;touch-action:none;}
  input[type=range]{display:block;width:100%;margin:0;-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;outline:none;cursor:pointer;background:var(--divider-color,#ddd);user-select:none;-webkit-user-select:none;}
  input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--primary-color,#03a9f4);cursor:pointer;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.3);}
  input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:var(--divider-color,#ddd);}
  input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--primary-color,#03a9f4);cursor:pointer;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.3);}
  .color-field{margin-bottom:14px;}
  .color-field-row{display:flex;align-items:center;gap:10px;}
  .color-swatch{width:44px;height:34px;padding:0;border:1px solid var(--divider-color,#ccc);border-radius:6px;cursor:pointer;background:none;flex-shrink:0;}
  .color-hex{flex:1;padding:8px 10px;font-size:13px;font-family:monospace;background:var(--card-background-color,#fff);color:var(--primary-text-color,#000);border:1px solid var(--divider-color,#ccc);border-radius:4px;box-sizing:border-box;}
  .color-hex:focus{outline:none;border-color:var(--primary-color,#03a9f4);}
  .pl-dd{border:1px solid var(--divider-color,#ccc);border-radius:6px;background:var(--card-background-color,#fff);}
  .pl-dd summary{cursor:pointer;padding:8px 10px;font-size:13px;color:var(--primary-text-color);list-style:none;display:flex;align-items:center;justify-content:space-between;user-select:none;}
  .pl-dd summary::-webkit-details-marker{display:none;}
  .pl-dd summary::after{content:'\\25BE';font-size:12px;color:var(--secondary-text-color);transition:transform .15s;}
  .pl-dd[open] summary::after{transform:rotate(180deg);}
  .pl-dd[open] summary{border-bottom:1px solid var(--divider-color,#ccc);}
  .pl-panel{padding:8px;}
  .pl-filter{width:100%;padding:6px 9px;font-size:12.5px;margin-bottom:6px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#000);border:1px solid var(--divider-color,#ccc);border-radius:4px;box-sizing:border-box;font-family:inherit;}
  .pl-filter:focus{outline:none;border-color:var(--primary-color,#03a9f4);}
  .pl-list{max-height:240px;overflow-y:auto;position:relative;}
  .pl-opt{display:flex;align-items:center;gap:10px;padding:6px 4px;cursor:pointer;border-radius:4px;}
  .pl-opt:hover{background:var(--secondary-background-color,#f5f5f5);}
  .pl-opt input{width:16px;height:16px;flex-shrink:0;accent-color:var(--primary-color,#03a9f4);cursor:pointer;margin:0;}
  .pl-num{min-width:18px;height:18px;border-radius:50%;background:var(--primary-color,#03a9f4);color:#fff;font-size:10px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}
  .pl-num:empty{visibility:hidden;}
  .pl-act{margin-left:auto;display:flex;gap:4px;flex-shrink:0;}
  .pl-sep{border-top:1px solid var(--divider-color,#ccc);margin-top:4px;padding-top:10px;}
  .pl-mv,.pl-rm{flex-shrink:0;width:22px;height:22px;padding:0;border:1px solid var(--divider-color,#ccc);border-radius:4px;background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color);cursor:pointer;font-size:11px;line-height:1;}
  .pl-mv{font-size:9px;}
  .pl-mv:hover:not(:disabled){background:var(--primary-color,#03a9f4);color:#fff;border-color:var(--primary-color,#03a9f4);}
  .pl-mv:disabled{opacity:.3;cursor:default;}
  .pl-rm:hover{background:var(--error-color,#db4437);color:#fff;border-color:var(--error-color,#db4437);}
  .pl-text{display:flex;flex-direction:column;min-width:0;}
  .pl-name{font-size:13px;color:var(--primary-text-color);}
  .pl-id{font-size:11px;color:var(--disabled-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .pl-tag{font-size:9px;font-weight:600;padding:1px 5px;border-radius:8px;background:var(--primary-color,#03a9f4);color:#fff;vertical-align:middle;}
  .pl-warn{background:var(--warning-color,#f4b942);color:#000;}
  .pl-empty{font-size:12px;color:var(--disabled-text-color);padding:8px 4px;}
  .pl-clear{margin-top:8px;padding:5px 10px;font-size:12px;border:1px solid var(--divider-color,#ccc);border-radius:4px;background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color);cursor:pointer;font-family:inherit;}
  .pl-clear:hover{background:var(--primary-color,#03a9f4);color:#fff;border-color:var(--primary-color,#03a9f4);}
  .order-list{border:1px solid var(--divider-color,#ccc);border-radius:6px;overflow:hidden;margin-bottom:6px;}
  .order-row{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--card-background-color,#fff);}
  .order-row:not(:last-child){border-bottom:1px solid var(--divider-color,#eee);}
  .order-label{font-size:12.5px;color:var(--primary-text-color);}
  .order-btns{display:flex;gap:4px;}
  .order-btn{width:26px;height:26px;border:1px solid var(--divider-color,#ccc);border-radius:4px;background:var(--secondary-background-color,#f5f5f5);color:var(--primary-text-color);cursor:pointer;font-size:10px;display:flex;align-items:center;justify-content:center;font-family:inherit;}
  .order-btn:hover:not(:disabled){background:var(--primary-color,#03a9f4);color:#fff;border-color:var(--primary-color,#03a9f4);}
  .order-btn:disabled{opacity:.3;cursor:default;}
`;

const DEFAULT_CUSTOM_COLORS = { accent:'#e5a00d', background:'#111113', surface:'#222228', elevated:'#2e2e38', text:'#f0f0f5', text_nav:'#9898aa', other_text:'#55555f', border:'#ffffff12' };

class MABrowserCardEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._config={};this._pendingTimer=null;this._playersOpen=false;this._playersFilter='';this._playersScroll=0;}
  set hass(hass){const first=!this._hass;this._hass=hass;if(first&&this._config&&Object.keys(this._config).length)this._render();}
  setConfig(config){this._config={...config};this._render();}
  _fire(config){clearTimeout(this._pendingTimer);this._pendingTimer=setTimeout(()=>{this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));},800);}
  _fireNow(config){clearTimeout(this._pendingTimer);this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));}
  _set(key,value,immediate=true){const c={...this._config};if(value===''||value===undefined||value===null)delete c[key];else c[key]=value;this._config=c;immediate?this._fireNow(c):this._fire(c);}
  _setSection(key,value,immediate=false){const c={...this._config},sec={...(c.home_sections||{})};if(value===null)delete sec[key];else sec[key]=value;if(!Object.keys(sec).length)delete c.home_sections;else c.home_sections=sec;this._config=c;immediate?this._fireNow(c):this._fire(c);}
  _setColor(key,value,immediate=true){const c={...this._config},cc={...(c.custom_colors||{})};if(value===undefined||value===null||value==='')delete cc[key];else cc[key]=value;if(!Object.keys(cc).length)delete c.custom_colors;else c.custom_colors=cc;this._config=c;immediate?this._fireNow(c):this._fire(c);}
  _setOrder(configKey,order,immediate=true){const c={...this._config};c[configKey]=order;this._config=c;immediate?this._fireNow(c):this._fire(c);}
  _v(key,def){return this._config[key]!==undefined?this._config[key]:def;}
  _esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  _render() {
    const c=this._config,sec=c.home_sections||{};
    const sp=this._v('sidebar_position','left'),pp=this._v('player_position','bottom');
    const th=this._v('theme','auto'),ca=this._v('click_action','play'),st=this._v('show_title',true);
    const spc=this._v('show_podcasts',false),sab=this._v('show_audiobooks',false),rfo=this._v('radio_favourites_only',true)!==false;
    const mpOpts=Object.keys(this._hass?.states||{}).filter(e=>e.startsWith('media_player.')).sort()
      .map(e=>({value:e,label:(this._hass.states[e].attributes.friendly_name||e)+' ('+e+')'}));
    if(c.default_player&&!mpOpts.some(o=>o.value===c.default_player)) mpOpts.push({value:c.default_player,label:c.default_player});
    mpOpts.unshift({value:'',label:'None (top of the list)'});
    const colorsEnabled=!!c.custom_colors;
    const ccVals={...DEFAULT_CUSTOM_COLORS,...(c.custom_colors||{})};
    this.shadowRoot.innerHTML='<style>'+EDITOR_CSS+'</style><div class="editor">'
      +'<div class="section-title">Required</div>'
      +this._textField('config_entry_id','Config Entry ID *',c.config_entry_id||'','01JXXX...','Settings \u2192 Devices &amp; Services \u2192 Music Assistant integration \u2192 three-dot menu \u2192 Copy entry ID')
      +this._textField('ma_addon_slug','MA add-on slug (secure ingress)',c.ma_addon_slug||'','d5369777_music_assistant','Routes MA data and artwork through Home Assistant; requires the MA add-on')
      +this._textField('ma_url','MA Server URL',c.ma_url||'','http://192.168.1.x:8095','Original MA address including port; optional with ingress, useful for rewriting artwork URLs')
      +'<div class="section-title">Recommended</div>'
      +this._pwField('ma_token','MA Access Token',c.ma_token||'','eyJ...','MA \u2192 Profile \u2192 Access Tokens \u2014 enables Recently Played &amp; Recently Added, Browse, Queue view and Add/Remove favourites')
      +this._textField('ma_username','MA Username',c.ma_username||'','e.g. paul','Optional: the Music Assistant user whose favourites and library are shown. MA keeps favourites per user, so set this if favourites are missing or incomplete')
      +'<div class="section-title">Layout</div>'
      +'<div class="field-row"><label>Sidebar position</label><select id="sidebar_position"><option value="left"'+(sp==='left'?' selected':'')+'>Left (default)</option><option value="top"'+(sp==='top'?' selected':'')+'>Top (horizontal nav bar)</option></select></div>'
      +'<div class="field-row"><label>Player position</label><select id="player_position"><option value="bottom"'+(pp==='bottom'?' selected':'')+'>Bottom (default)</option><option value="top"'+(pp==='top'?' selected':'')+'>Top</option></select><div class="hint">In top sidebar mode: bottom pins player to card bottom</div></div>'
      +this._sliderField('height','Card height',this._v('height',580),300,900,10,'px','')
      +this._sliderField('sidebar_width','Sidebar width',this._v('sidebar_width',195),100,320,5,'px','Left sidebar only')
      +this._sliderField('tile_size','Artwork size',this._v('tile_size',105),70,220,5,'px','Scales album, artist and track artwork together')
      +'<div class="toggle-row"><div><div class="toggle-label">Show title bar</div><div class="toggle-hint">Hide to save vertical space</div></div><label class="toggle-switch"><input type="checkbox" id="show_title"'+(st?' checked':'')+' /><span class="toggle-track"></span></label></div>'
      +'<div class="section-title">Appearance</div>'
      +'<div class="field-row"><label>Theme</label><select id="theme"><option value="auto"'+(th==='auto'?' selected':'')+'>Auto (follows HA theme)</option><option value="dark"'+(th==='dark'?' selected':'')+'>Dark</option><option value="light"'+(th==='light'?' selected':'')+'>Light</option><option value="retro"'+(th==='retro'?' selected':'')+'>Retro</option></select></div>'
      +this._sliderField('font_size','Font size',this._v('font_size',13),9,22,1,'px','Base text size for the whole card (default 13)')
      +this._textField('title','Title text',c.title||'','Music','')
      +this._textField('subtitle','Subtitle text',c.subtitle||'','Music Assistant','')
      +this._textField('icon','Icon',c.icon||'','mdi:music','Any MDI icon e.g. mdi:speaker, mdi:headphones, mdi:radio')
      +'<div class="section-title">Custom Colours</div>'
      +'<div class="toggle-row"><div><div class="toggle-label">Override theme colours</div><div class="toggle-hint">Set your own palette instead of the theme above. Has little effect on the Retro theme, which uses fixed colours.</div></div><label class="toggle-switch"><input type="checkbox" id="colors_enabled"'+(colorsEnabled?' checked':'')+' /><span class="toggle-track"></span></label></div>'
      +'<div id="colorFields" style="'+(colorsEnabled?'':'display:none')+'">'
      +this._colorField('accent','Accent',ccVals.accent,'Highlights, play button, active nav, progress bar')
      +this._colorField('background','Background',ccVals.background,'Outer card background')
      +this._colorField('surface','Surface',ccVals.surface,'Sidebar, artwork placeholders, search bar, controls')
      +this._colorField('elevated','Elevated surface',ccVals.elevated,'Track art tiles, hover/active backgrounds')
      +this._colorField('text','Primary text',ccVals.text,'Titles and main text')
      +this._colorField('text_nav','Nav text',ccVals.text_nav,'Nav button text')
      +this._colorField('other_text','Other text',ccVals.other_text,'Other/tertiary text')
      +this._colorField('border','Border',ccVals.border,'Borders and dividers')
      +'</div>'
      +'<div class="section-title">Behaviour</div>'
      +'<div class="field-row"><label>Single click action</label><select id="click_action"><option value="play"'+(ca==='play'?' selected':'')+'>Play immediately (default)</option><option value="enqueue"'+(ca==='enqueue'?' selected':'')+'>Add to queue</option><option value="browse"'+(ca==='browse'?' selected':'')+'>Browse (show tracks)</option></select><div class="hint">Browse opens an album or playlist\u2019s track list instead of playing it (artists already open their albums this way). Requires an MA access token. Also available any time via right-click / long-press \u2192 "Browse tracks", regardless of this setting</div></div>'
      +this._selectField('artist_album_sort','Artist page album order',[{value:'off',label:'Off (order provided by Music Assistant, default)'},{value:'year_desc',label:'Year: newest first'},{value:'year_asc',label:'Year: oldest first'},{value:'alpha',label:'Alphabetical (A-Z)'}],this._v('artist_album_sort','off'),'Order of albums when you open an artist')
      +this._selectField('favourites_sort','Favourites sort order',[{value:'alpha',label:'Alphabetical (A-Z, default)'},{value:'last_played',label:'Last played'},{value:'most_played',label:'Most played'},{value:'least_played',label:'Least played'}],this._v('favourites_sort','alpha'),'Order of favourite playlists, albums, artists, tracks and radio. Play counts are as recorded by Music Assistant; items with no plays are still shown')
      +'<div class="section-title">Content Types</div>'
      +'<div class="toggle-row"><div><div class="toggle-label">Show Podcasts</div><div class="toggle-hint">Adds a Podcasts section to the sidebar and search</div></div><label class="toggle-switch"><input type="checkbox" id="show_podcasts"'+(spc?' checked':'')+' /><span class="toggle-track"></span></label></div>'
      +'<div class="toggle-row"><div><div class="toggle-label">Radio: favourites only</div><div class="toggle-hint">Off shows every station in your MA library on the home page and Radio tab</div></div><label class="toggle-switch"><input type="checkbox" id="radio_favourites_only"'+(rfo?' checked':'')+' /><span class="toggle-track"></span></label></div>'
      +'<div class="toggle-row"><div><div class="toggle-label">Show Audiobooks</div><div class="toggle-hint">Adds an Audiobooks section to the sidebar and search</div></div><label class="toggle-switch"><input type="checkbox" id="show_audiobooks"'+(sab?' checked':'')+' /><span class="toggle-track"></span></label></div>'
      +'<div class="section-title">Search Results Order</div>'
      +'<div class="hint" style="margin-bottom:10px;font-size:12px">Order sections appear in on the search results screen</div>'
      +this._orderField('search_order',DEFAULT_SEARCH_ORDER,SEARCH_ORDER_LABELS)
      +'<div class="section-title">Home Screen Sections</div>'
      +'<div class="hint" style="margin-bottom:14px;font-size:12px">Set a section to 0 to hide it entirely</div>'
      +this._sliderField('sec_favourite_playlists','Favourite playlists',sec.favourite_playlists??0,0,50,1,'','favourited playlists in MA')
      +this._sliderField('sec_favourite_albums','Favourite albums',sec.favourite_albums??0,0,50,1,'','favourited albums in MA')
      +this._sliderField('sec_favourite_artists','Favourite artists',sec.favourite_artists??0,0,50,1,'','favourited artists in MA')
      +this._sliderField('sec_favourite_tracks','Favourite tracks',sec.favourite_tracks??0,0,50,1,'','favourited tracks in MA')
      +this._sliderField('sec_radio','Radio stations',sec.radio??50,0,50,1,'','favourited stations in MA')
      +this._sliderField('sec_recently_played','Recently played',sec.recently_played??20,0,50,1,'','requires ma_token')
      +this._sliderField('sec_recently_added','Recently added',sec.recently_added??20,0,50,1,'','requires ma_token')
      +this._sliderField('sec_discover','Discover (random)',sec.discover??20,0,50,1,'','')
      +this._sliderField('sec_continue_podcasts','Up next (podcasts)',sec.continue_podcasts??10,0,30,1,'','requires ma_token + Show Podcasts \u2014 checks this many favourited podcasts for their next unfinished episode')
      +this._sliderField('sec_continue_audiobooks','Continue listening (audiobooks)',sec.continue_audiobooks??10,0,30,1,'','requires ma_token + Show Audiobooks')
      +'<div class="section-title">Home Screen Order</div>'
      +'<div class="hint" style="margin-bottom:10px;font-size:12px">Order sections appear in on the home screen, top to bottom (hidden sections above are simply skipped)</div>'
      +this._orderField('home_order',DEFAULT_HOME_ORDER,HOME_ORDER_LABELS)
      +'<div class="section-title">Players</div>'
      +this._toggleField('auto_follow','Auto-follow playing player','Select whichever player is playing. If none, use the player in this device\u2019s area, else the top of the list',this._v('auto_follow',true))
      +this._sliderField('manual_hold_minutes','Manual selection hold',this._v('manual_hold_minutes',5),0,60,1,'min','How long a manually chosen player overrides auto-follow. 0 = until the page is reloaded')
      +this._toggleField('use_app_area','Use this device\u2019s area','When nothing is playing, select the first player in the same area as the device running this card',this._v('use_app_area',true))
      +this._selectField('default_player','Default player',mpOpts,c.default_player||'','Used when nothing is playing and no area player applies')
      +this._textField('area','Area override (optional)',c.area||'','e.g. kitchen','Area name or ID. Normally detected automatically; can also be set per device with ?area=kitchen on the dashboard URL')
      +this._toggleField('show_all_playing_players','Show all playing players','Strip above the player bar listing everything playing, with artwork. Sync groups appear once',this._v('show_all_playing_players',true))
      +this._playersField()
      +'</div>';
    this._attachListeners();
  }

  // Dropdown checklist of media players. Nothing ticked = no `players` key = auto-detect.
  // Ticked players are listed first, in the order they appear in the card; the rest follow (MA first).
  _playersSel(){return [...new Set(this._config.players||[])];}
  _playersRows(){
    const states=this._hass?.states||{},sel=this._playersSel();
    const isMA=st=>{const a=st.attributes||{};return a.app_id==='music_assistant'||!!a.mass_player_type||!!a.active_queue;};
    const info=id=>{const st=states[id];return st?{id,name:st.attributes.friendly_name||id,ma:isMA(st),missing:false}:{id,name:id,ma:false,missing:true};};
    const ticked=sel.map(info);
    const rest=Object.keys(states).filter(e=>e.startsWith('media_player.')&&!sel.includes(e)).map(info)
      .sort((a,b)=>(a.ma===b.ma?0:a.ma?-1:1)||a.name.localeCompare(b.name));
    const row=(i,idx,sepTop)=>{
      const on=idx>=0,e=this._esc(i.id);
      return '<label class="pl-opt'+(sepTop?' pl-sep':'')+'" data-search="'+this._esc((i.name+' '+i.id).toLowerCase())+'">'
        +'<input type="checkbox" data-entity="'+e+'"'+(on?' checked':'')+' />'
        +'<span class="pl-num">'+(on?idx+1:'')+'</span>'
        +'<span class="pl-text"><span class="pl-name">'+this._esc(i.name)+(i.ma?' <span class="pl-tag">MA</span>':'')+(i.missing?' <span class="pl-tag pl-warn">not found</span>':'')+'</span>'
        +(i.name!==i.id?'<span class="pl-id">'+e+'</span>':'')+'</span>'
        +((on||i.missing)?'<span class="pl-act">'
          +(on?'<button type="button" class="pl-mv" data-dir="-1" data-entity="'+e+'" title="Move up"'+(idx===0?' disabled':'')+'>\u25B2</button>'
              +'<button type="button" class="pl-mv" data-dir="1" data-entity="'+e+'" title="Move down"'+(idx===sel.length-1?' disabled':'')+'>\u25BC</button>':'')
          +(i.missing?'<button type="button" class="pl-rm" data-entity="'+e+'" title="Remove from config">\u2715</button>':'')
          +'</span>':'')
        +'</label>';
    };
    return ticked.map((i,n)=>row(i,n,false)).concat(rest.map((i,n)=>row(i,-1,n===0&&ticked.length>0))).join('')
      ||'<div class="pl-empty">No media players found</div>';
  }
  _playersField(){
    const total=Object.keys(this._hass?.states||{}).filter(e=>e.startsWith('media_player.')).length+this._playersSel().length;
    return '<div class="field-row"><label>Players to include</label>'
      +'<details class="pl-dd" id="players_dd"'+(this._playersOpen?' open':'')+'><summary id="players_sum">'+this._playersSummary(this._playersSel().length)+'</summary>'
      +'<div class="pl-panel">'
      +(total>8?'<input type="text" id="players_filter" class="pl-filter" placeholder="Filter players\u2026" value="'+this._esc(this._playersFilter)+'" />':'')
      +'<div class="pl-list" id="players_list">'+this._playersRows()+'</div>'
      +'<button type="button" class="pl-clear" id="players_clear">Clear selection (auto-detect)</button>'
      +'</div></details>'
      +'<div class="hint">Tick the players to show in the card. Ticked players move to the top, numbered in the order they appear in the card \u2014 use \u25B2\u25BC to reorder. Leave none ticked to auto-detect all Music Assistant players.</div></div>';
  }
  _playersSummary(n){return n?n+' player'+(n===1?'':'s')+' selected':'Auto-detect all MA players';}
  _attachPlayersListeners(){
    const self=this,sr=this.shadowRoot;
    const dd=sr.getElementById('players_dd'),list=sr.getElementById('players_list'),filter=sr.getElementById('players_filter');
    if(!dd||!list)return;
    const applyFilter=()=>{const q=(self._playersFilter||'').trim().toLowerCase();list.querySelectorAll('.pl-opt').forEach(o=>{o.style.display=(!q||o.dataset.search.includes(q))?'':'none';});};
    const commit=(arr,focusSel)=>{self._set('players',arr.length?arr:undefined);rebuild(focusSel);};
    const bind=()=>{
      list.querySelectorAll('input[type=checkbox]').forEach(cb=>cb.addEventListener('change',()=>{
        const cur=self._playersSel(),id=cb.dataset.entity,at=cur.indexOf(id);
        if(cb.checked&&at<0)cur.push(id);else if(!cb.checked&&at>=0)cur.splice(at,1);
        commit(cur);
      }));
      list.querySelectorAll('.pl-mv').forEach(btn=>btn.addEventListener('click',ev=>{
        ev.preventDefault();ev.stopPropagation();
        const cur=self._playersSel(),i=cur.indexOf(btn.dataset.entity),j=i+Number(btn.dataset.dir);
        if(i<0||j<0||j>=cur.length)return;
        [cur[i],cur[j]]=[cur[j],cur[i]];
        commit(cur,'.pl-mv[data-entity="'+btn.dataset.entity+'"][data-dir="'+btn.dataset.dir+'"]');
      }));
      list.querySelectorAll('.pl-rm').forEach(btn=>btn.addEventListener('click',ev=>{
        ev.preventDefault();ev.stopPropagation();
        commit(self._playersSel().filter(e=>e!==btn.dataset.entity));
      }));
    };
    const rebuild=focusSel=>{
      const top=list.scrollTop;
      list.innerHTML=self._playersRows();
      bind();applyFilter();list.scrollTop=top;
      const sum=sr.getElementById('players_sum');if(sum)sum.textContent=self._playersSummary(self._playersSel().length);
      if(focusSel){
        const el=list.querySelector(focusSel);
        if(el){
          if(!el.disabled)el.focus({preventScroll:true});
          const row=el.closest('.pl-opt');   // keep the moved row visible inside the list
          if(row.offsetTop<list.scrollTop)list.scrollTop=row.offsetTop;
          else if(row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop+row.offsetHeight-list.clientHeight;
        }
      }
    };
    dd.addEventListener('toggle',()=>{self._playersOpen=dd.open;});
    list.addEventListener('scroll',()=>{self._playersScroll=list.scrollTop;});
    sr.getElementById('players_clear').addEventListener('click',()=>commit([]));
    if(filter)filter.addEventListener('input',()=>{self._playersFilter=filter.value;applyFilter();});
    bind();applyFilter();list.scrollTop=self._playersScroll;
  }

  _textField(id,label,value,placeholder,hint){return '<div class="field-row"><label>'+label+'</label><input type="text" id="'+id+'" value="'+this._esc(value)+'" placeholder="'+this._esc(placeholder)+'" />'+(hint?'<div class="hint">'+hint+'</div>':'')+'</div>';}
  _pwField(id,label,value,placeholder,hint){return '<div class="field-row"><label>'+label+'</label><input type="password" id="'+id+'" value="'+this._esc(value)+'" placeholder="'+this._esc(placeholder)+'" />'+(hint?'<div class="hint">'+hint+'</div>':'')+'</div>';}
  _selectField(id,label,options,value,hint){
    return '<div class="field-row"><label>'+label+'</label><select id="'+id+'">'+options.map(o=>'<option value="'+this._esc(o.value)+'"'+(o.value===value?' selected':'')+'>'+this._esc(o.label)+'</option>').join('')+'</select>'+(hint?'<div class="hint">'+hint+'</div>':'')+'</div>';
  }
  _toggleField(id,label,hint,checked){
    return '<div class="toggle-row"><div><div class="toggle-label">'+label+'</div>'+(hint?'<div class="toggle-hint">'+hint+'</div>':'')+'</div><label class="toggle-switch"><input type="checkbox" id="'+id+'"'+(checked?' checked':'')+' /><span class="toggle-track"></span></label></div>';
  }
  _sliderField(id,label,value,min,max,step,unit,hint){
    const isZero=(value===0&&min===0&&id.indexOf('sec_')===0);
    return '<div class="slider-row"><div class="slider-header"><span class="slider-label">'+label+'</span><input type="number" class="slider-number" id="'+id+'_num" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'" />'+(unit?'<span class="slider-unit">'+unit+'</span>':'')+'</div><div class="range-wrap"><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'" /></div>'+(hint?'<div class="slider-hint">'+hint+'</div>':'')+(isZero?'<div class="zero-hint">&#x26A0; This section is hidden</div>':'')+'</div>';
  }
  _colorField(id,label,value,hint){
    return '<div class="color-field"><label>'+label+'</label><div class="color-field-row"><input type="color" class="color-swatch" id="color_'+id+'" value="'+this._esc(value)+'" /><input type="text" class="color-hex" id="color_'+id+'_hex" value="'+this._esc(value)+'" maxlength="7" /></div>'+(hint?'<div class="hint">'+hint+'</div>':'')+'</div>';
  }
  _orderField(configKey,defaultOrder,labels){
    const order=resolveOrder(this._config[configKey],defaultOrder,labels);
    const rows=order.map((key,i)=>
      '<div class="order-row" data-key="'+key+'">'
      +'<span class="order-label">'+labels[key]+'</span>'
      +'<div class="order-btns">'
      +'<button type="button" class="order-btn" data-config-key="'+configKey+'" data-dir="up"'+(i===0?' disabled':'')+'>&#x25B2;</button>'
      +'<button type="button" class="order-btn" data-config-key="'+configKey+'" data-dir="down"'+(i===order.length-1?' disabled':'')+'>&#x25BC;</button>'
      +'</div></div>'
    ).join('');
    return '<div class="order-list">'+rows+'</div>';
  }

  _attachListeners() {
    const sr=this.shadowRoot,self=this;
    sr.addEventListener('pointerdown',e=>e.stopPropagation());
    sr.addEventListener('mousedown',e=>e.stopPropagation());
    sr.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
    ['config_entry_id','ma_url','ma_username','ma_addon_slug','title','subtitle','icon','area'].forEach(id=>{const el=sr.getElementById(id);if(el)el.addEventListener('change',()=>self._set(id,el.value.trim()||undefined));});
    const tokenEl=sr.getElementById('ma_token');if(tokenEl)tokenEl.addEventListener('change',()=>self._set('ma_token',tokenEl.value.trim()||undefined));
    self._attachPlayersListeners();
    ['sidebar_position','player_position','theme','click_action','artist_album_sort','favourites_sort','default_player'].forEach(id=>{const el=sr.getElementById(id);if(el)el.addEventListener('change',()=>self._set(id,el.value));});
    const showTitle=sr.getElementById('show_title');if(showTitle)showTitle.addEventListener('change',()=>self._set('show_title',showTitle.checked));
    const showPodcasts=sr.getElementById('show_podcasts');if(showPodcasts)showPodcasts.addEventListener('change',()=>self._set('show_podcasts',showPodcasts.checked));
    ['auto_follow','use_app_area','show_all_playing_players'].forEach(id=>{const el=sr.getElementById(id);if(el)el.addEventListener('change',()=>self._set(id,el.checked));});
    const radioFav=sr.getElementById('radio_favourites_only');if(radioFav)radioFav.addEventListener('change',()=>self._set('radio_favourites_only',radioFav.checked));
    const showAudiobooks=sr.getElementById('show_audiobooks');if(showAudiobooks)showAudiobooks.addEventListener('change',()=>self._set('show_audiobooks',showAudiobooks.checked));
    ['height','sidebar_width','tile_size','font_size','manual_hold_minutes'].forEach(id=>{
      const slider=sr.getElementById(id),numBox=sr.getElementById(id+'_num');if(!slider||!numBox)return;
      slider.addEventListener('input',()=>{numBox.value=slider.value;self._set(id,+slider.value,false);});
      numBox.addEventListener('change',()=>{const v=Math.min(+slider.max,Math.max(+slider.min,+numBox.value));slider.value=v;numBox.value=v;self._set(id,v,true);});
    });
    const secMap={'sec_favourite_playlists':'favourite_playlists','sec_favourite_albums':'favourite_albums','sec_favourite_artists':'favourite_artists','sec_favourite_tracks':'favourite_tracks','sec_radio':'radio','sec_recently_played':'recently_played','sec_recently_added':'recently_added','sec_discover':'discover','sec_continue_podcasts':'continue_podcasts','sec_continue_audiobooks':'continue_audiobooks'};
    Object.keys(secMap).forEach(elId=>{
      const key=secMap[elId],slider=sr.getElementById(elId),numBox=sr.getElementById(elId+'_num');if(!slider||!numBox)return;
      slider.addEventListener('input',()=>{numBox.value=slider.value;const zh=slider.closest('.slider-row').querySelector('.zero-hint');if(zh)zh.style.display=(+slider.value===0)?'':'none';self._setSection(key,+slider.value,false);});
      numBox.addEventListener('change',()=>{const v=Math.min(+slider.max,Math.max(+slider.min,+numBox.value));slider.value=v;numBox.value=v;const zh=slider.closest('.slider-row').querySelector('.zero-hint');if(zh)zh.style.display=(v===0)?'':'none';self._setSection(key,v,true);});
    });
    const colorsEnabledEl=sr.getElementById('colors_enabled');
    if(colorsEnabledEl){
      colorsEnabledEl.addEventListener('change',()=>{
        const fieldsDiv=sr.getElementById('colorFields');
        if(colorsEnabledEl.checked){
          if(fieldsDiv)fieldsDiv.style.display='';
          const c={...self._config};
          if(!c.custom_colors) c.custom_colors={...DEFAULT_CUSTOM_COLORS};
          self._config=c; self._fireNow(c);
        } else {
          if(fieldsDiv)fieldsDiv.style.display='none';
          const c={...self._config}; delete c.custom_colors; self._config=c; self._fireNow(c);
        }
      });
    }
    Object.keys(DEFAULT_CUSTOM_COLORS).forEach(key=>{
      const colorInput=sr.getElementById('color_'+key), hexInput=sr.getElementById('color_'+key+'_hex');
      if(!colorInput||!hexInput) return;
      colorInput.addEventListener('input',()=>{hexInput.value=colorInput.value;self._setColor(key,colorInput.value,false);});
      colorInput.addEventListener('change',()=>self._setColor(key,colorInput.value,true));
      hexInput.addEventListener('change',()=>{
        let v=hexInput.value.trim();
        if(/^#[0-9a-fA-F]{6}$/.test(v)){colorInput.value=v;self._setColor(key,v,true);}
        else{hexInput.value=colorInput.value;}
      });
    });
    sr.querySelectorAll('.order-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const configKey=btn.dataset.configKey;
        const dir=btn.dataset.dir;
        const row=btn.closest('.order-row');
        const key=row?.dataset.key;
        if(!key) return;
        const defaultOrder = configKey==='home_order' ? DEFAULT_HOME_ORDER : DEFAULT_SEARCH_ORDER;
        const labels       = configKey==='home_order' ? HOME_ORDER_LABELS  : SEARCH_ORDER_LABELS;
        const order=resolveOrder(self._config[configKey],defaultOrder,labels);
        const idx=order.indexOf(key);
        const swapIdx=dir==='up'?idx-1:idx+1;
        if(idx<0||swapIdx<0||swapIdx>=order.length) return;
        [order[idx],order[swapIdx]]=[order[swapIdx],order[idx]];
        self._setOrder(configKey,order,true);
        self._render();
      });
    });
  }
}

customElements.define('ma-browser-card-editor', MABrowserCardEditor);

console.info('%c Music Assistant Media Hub %c v3.14.1 ','background:#c9a84c;color:#000;font-weight:700;padding:2px 4px;border-radius:3px 0 0 3px','background:#333;color:#fff;padding:2px 4px;border-radius:0 3px 3px 0');
