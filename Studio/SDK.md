# FluidU1 Theme Studio · Creator SDK

Design visually by opening **index.html**. No account, printer or developer tools are needed. To generate projects from your own design tools, use **sdk.js**. It works offline and has no package dependencies.

## Updating the SDK

Use the SDK from the same **FluidU1 target version and Studio revision** as your editor. The firmware version, Studio revision and your theme’s own version are separate. Updating a printer cannot update a file already copied to your computer.

1. Save your project JSON and disconnect the session in Studio. Stop the MCP server in your client.
2. Extract the matching SDK ZIP to a new, private folder. The Creator Kit also includes these files in **Studio/**. A configured desktop launcher can export its current verified set using `--offline --export-sdk NEW_FOLDER`. To check for updates first, run the launcher with `--check-update`. A standalone HTML editor can also save its own **SDK** and **GUI profile** from the top bar.
3. In the new folder, run `node sdk.js profile FILE` with a new filename and compare the firmware and renderer to the editor’s SDK panel. Use `node sdk.js check PROJECT.json` on your saved project. A profile describes an editor target. It does not query the printer.
4. Run `node sdk.js config json` or `node sdk.js config toml` again. Replace only this server’s entry in your client. For file mode update the absolute path to sdk.js and keep your chosen project paths. Restart the client. Choose the **FluidU1-MCP** folder beside the new sdk.js and connect again in Studio.

After a failed check, keep the last matching editor and SDK together. Do not copy a previous session directory into the new SDK. Projects that need newer features must wait for compatible printer support.

## Local MCP tools

The optional server runs over standard input and output in Node.js 22 LTS or later. It has no package dependencies, listening port, printer connection or account of its own. Your client launches the process. Use a private, writable folder outside cloud sync and choose clients you trust.

### Live design review

Run either command in the extracted SDK folder. Merge the generated entry into your client’s existing configuration. The command prints configuration, and the client starts the server when you enable it.

```sh
node sdk.js config json
node sdk.js config toml
```

The generated entry runs `node sdk.js mcp --studio` with absolute paths. Start the client and open **AI · MCP** in the matching editor in desktop Chrome or Edge. Choose only the **FluidU1-MCP** folder created next to the SDK. Match the session code from `studio_status` if needed. Pick **Read only** or **Propose edits**, then click **Connect**. The client can discover the public profile before connection. Access to the open design requires consent in Studio.

Try asking the agent to “inspect Home, suggest a layout for left-handed use, compare the proposed map to the original and wait for my review.” Review each affected screen in Studio. A single **Undo** rolls back an accepted proposal. An edit made while a proposal is open invalidates it. Close the connection with **Disconnect** before switching projects. Closing the dialog alone keeps it active.

### File mode

For a client without a browser, replace the server arguments in your configuration with one of these forms. Use absolute paths in your client. The mode and filenames are chosen at launch.

```sh
node sdk.js mcp --project Original.json
node sdk.js mcp --project Original.json --out Preview.json
node sdk.js mcp --new --out FirstDraft.json
```

The first command gives read-only access to a snapshot. Specifying **--out** authorizes one new copy at that path. The agent can export without a second approval in file mode. The original stays unchanged. The new JSON contains your private assets, so keep it in a private folder. Open it in Studio to compare and keep the original if you prefer it. Start a fresh session to create another variation.

### Tool sequence

| Tool | Purpose |
| --- | --- |
| `studio_status` | Read connection state, current revision, access and the latest proposal decision. |
| `theme_profile` | Discover public controls, screen limits, panel offsets and menu positions. Optionally select one `page`. |
| `theme_inspect` | Read colours, geometry and costs for the whole theme or one page. Pass `proposal` for a pending design. |
| `theme_preview` | Request one `page` and optionally a `proposal`. The client receives a 480 × 320 PNG map and a numbered list of public control IDs. Text, artwork and live values are omitted. Use Studio for the visual result. |
| `theme_audit` | Check the current design or a pending `proposal` against layout, contrast, compatibility and artwork limits. Contrast suggestions cover flat surfaces. Review text over artwork visually. |
| `theme_propose` | Submit the latest `revision` and 1–40 edits together. Studio requires user approval. Only one proposal can be pending. |
| `theme_withdraw` | Drop one pending `proposal`. |
| `theme_export` | Save a pending `proposal` to the preselected new file in copy mode only. |

Use the revision from `theme_inspect` in the same session. An example change set for `theme_propose` follows. Replace the sample revision before calling the tool.

```json
{
  "revision": "0123456789abcdef0123456789abcdef",
  "edits": [
    {"op":"home","mode":"bottom"},
    {"op":"palette","bg":"#11222e","fill":"#203945","accent":"#74e5cc"},
    {"op":"control","page":"Home","id":"bed","radius":8},
    {"op":"transition","style":"fade","ms":240},
    {"op":"contrast"}
  ]
}
```

The advertised input schema includes layout presets, individual controls, swaps, navigation, motion and print rows, menu order, secondary panels, transitions, finishes and colour tools. Use the existing editor to import media, edit custom text and inspect animated states. The server has no tool for executing commands, accepting a proposal in Studio, choosing files, compiling firmware or publishing a theme.

### Privacy and troubleshooting

The MCP client can share tool outputs with its AI provider. Project names, captions, layer names, original media and font data are excluded from tool output. Separate file or shell tools in your client have their own permissions. The connection folder holds a session marker and temporary requests and replies. Keep it private. After an abrupt shutdown, Studio ignores expired sessions. When the client restarts, the SDK cleans up matching exchanges left by stopped processes. Keep other files outside this folder.

If you have no session in the list, check the exact SDK version and folder, restart the server and choose the folder again. Keep the editor in Design mode with no unfinished modal edits. Bring the tab to the foreground if background throttling causes a timeout. Check `studio_status` before retrying. Disconnect, export the current SDK and restart your client after a Studio upgrade.

## Match an editor release

The SDK embedded in Studio matches the editor. Choose **SDK → Save SDK** in the standalone or desktop edition. In the offline web folder use the included **sdk.js**. The desktop launcher can also export the SDK, documentation and GUI profile with `--offline --export-sdk NEW_DIRECTORY`. The directory must be new.

```sh
node sdk.js profile gui.json
node sdk.js migrate original.json upgraded.json
node sdk.js check upgraded.json
```

`FluidThemes.profile()` returns a copy of the public controls, panel examples, target firmware and renderer level. `FluidThemes.compatibility(project)` reports the minimum level and reasons. A null minimum means the project uses the base feature set.

`FluidThemes.migrate(input)` takes the same input as parse and returns a validated project and a list of changed screens. The original five-placeholder Print layout, single-row Files, Settings and Motion pages are rebuilt with current geometry. Where roles match, styles survive. Missing navigation and toolheads are added to the original six-control Home. Ambiguous layouts and future formats are rejected. Current projects pass through unchanged. The command never writes over a file.

## Make your first project

With Node.js 20 or later, open a terminal in the extracted folder and run

    node sdk.js new MyTheme.json
    node sdk.js check MyTheme.json

The first command creates a new file and refuses to overwrite an existing one. The second prints OK and returns exit code 0 on success. A rejected project returns exit code 1. Open MyTheme.json in Studio, choose Print, move the preview to the right, and try the Paused scenario.

## Open a project from another editor

Use the same checks as **Export for review** before importing a complete project.

    const sdk = require("./sdk.js")
    const fs = require("node:fs")
    const project = sdk.parse(fs.readFileSync("MyTheme.json"))

Supply plain UTF-8 JSON without a byte order mark. The limit is 64 KiB for layouts and 3 MiB with artwork. Use each field name once per object and write numbers as integers without decimal points or exponents. The CLI, Studio and review tools reject ambiguous input. The editor can also open an unfinished layout to repair missing or overlapping controls. Export becomes available when the layout passes.

## Create a right-handed layout

Save the following example next to sdk.js as right.cjs and run it with node right.cjs. Open Right.json in Studio. The example moves the navigation strip to the right on all five pages.

    const fs = require("node:fs");
    const themes = require("./sdk.js");
    const project = themes.create("Right");
    for (const page of Object.values(project.pages)) {
      for (const item of page) {
        item.x += item.id.startsWith("nav") ? 424 : -56;
      }
    }
    fs.writeFileSync("Right.json", themes.serialize(project), {flag:"wx"});

## API

| Method | Result |
| --- | --- |
| accent(colour) | The visible accent after adjustment for dark surfaces |
| mix(fill, background, opacity) | Surface colour at 0–100 percent opacity |
| dock(project, side, page) | Returns a new project with the strip on "left" or "right". Omit page for all five. Throws if any affected layout cannot fit. |
| copyNavigation(project, source, mode) | Copy navigation by button identity from one page to the other four. Mode "style" copies fill, ink, opacity and radius. Mode "all" also copies geometry and mirrors horizontal offsets on opposite strips. Both return a validated copy. |
| create(name) | A new editable project with all five pages |
| components() | A copy of the page and component definitions |
| validate(project) | An array of messages, empty for valid layouts |
| serialize(project) | Formatted JSON, or an exception if the project is invalid |

In a browser, load sdk.js as a classic script before your own script and use FluidThemes. In Node.js, use require as shown above.

Each component definition gives the minimum width and height, then the starting x, y, width, height and corner radius. Coordinates are in logical pixels from the top left. The reference canvas is 480 × 320. See README.md for fixed viewports and state-dependent controls.

## Artwork and motion

Use the optional `art` property for artwork, light surfaces and transitions. A layout without this property retains its previous requirements. All coordinates refer to the 480 × 320 design surface. You can generate the following project with Node.js from the Studio directory.

```js
const sdk = require("./sdk.js")
const fs = require("node:fs")
const project = sdk.create("Sundial")
const a = sdk.art
project.art = a.create()
project.art.transition = "fade"
project.art.layers.push({
  ...a.layer("Home"),
  kind: "skin", role: "nozzle", name: "Ceramic",
  w: 124, h: 128, r: 12, effect: "bevel", a: "#ece5db", b: "#949fb5"
}, {
  ...a.layer("Home"),
  kind: "icon", role: "nav0", name: "Home",
  shape: "diamond", effect: "gradient", w: 26, h: 26,
  a: "#ffd48e", b: "#ff8839",
  driver: "bed", keys: [[0, 0, 0, 65], [600, 0, 0, 100]]
})
console.log(a.cost(project.art), sdk.compatibility(project))
fs.writeFileSync("Sundial.review.json", sdk.serialize(project), {flag: "wx"})
```

Open the file in Studio to adjust it. Run `node sdk.js check Sundial.review.json` before submitting. Renderer 25 is required for projects with artwork.

| API | Result |
| --- | --- |
| `art.create()` | A new settings object with version 1, fps, transition, ms and layers |
| `art.layer(scene)` | A complete decoration with required defaults |
| `art.scenes`, `kinds`, `states`, `shapes`, `effects`, `drivers`, `transitions` | Supported values on the art object |
| `art.validate(art)` | An array of problems, empty for valid artwork |
| `art.cost(art)` | Bytes, maximum scene pixels, dynamic pixels, animation count and estimates. The RAM estimate excludes system and renderer overhead. |
| `art.pose(layer, t)` | X offset, Y offset and opacity at time 0 through 1000 |
| `art.raster(layer, frame)` | A frame of RGBA bytes, with frame numbering starting at zero |

### Data rules

- Use the exact fields returned by the helpers. A decoration uses an empty role and normal state. Its position is its upper left corner. **All** applies to the five main pages and Details. Finishes and icons require a main screen and a matching role, with x and y both zero. They are centred and clipped to the control. Keep the print actions under device control.
- Create one finish or icon per control and state. Icon roles range from nav0 to nav4, with up to 36 × 36 pixels. Supply a normal icon before adding alternatives. Finishes use kind `skin`. Square corners use shape `round` with radius `r` set to zero.
- For shape `pixels`, set `rgba` to standard base64 of straight RGBA bytes in row order, starting at top left. Append frames before encoding. Other shapes require one frame and an empty rgba string. The six-digit hex fields a and b define the body and edge colours.
- Use one to five keys in ascending order. Each holds time in thousandths, integer X and Y offsets and opacity from 0 to 100. Start at time 0. Keep all poses inside the canvas. Only decorations can have nonzero offsets. The final pose is held. A still layer needs one key and one frame.
- Loop duration is 100 to 30,000 ms. Bed temperature maps 0–120 °C, active nozzle maps 0–320 °C and progress maps 0–100% to the timeline. Printing, paused, bed heating, idle and complete use the endpoints. These simulated or live values only drive visuals.
- Transition duration is 80–500 ms. The frame rate is 1–15 with an 8 fps ceiling on decorative motion while printing. Use up to 24 frames per layer, 48 layers total and 2 MiB of compiled theme data. Keep each scene within 360,000 pixels and four moving layers totalling 65,536 pixels. Check the budget before adding more frames.
- Native controls, interaction logic, status labels and recovery stay in the printer. For supported secondary views, use the panel settings below. Some system dialogs inherit surface styling only. The printer can dim or omit decorations on these views. Import custom lettering with Studio to keep the project independent of font files.

## Before submitting

- Send only the JSON from **Export for review** or serialize. Saved drafts can contain unfinished experiments.
- Use UTF-8 without a byte order mark. Keep a layout within 65,536 bytes or an artwork project within 3,145,728 bytes. Use unique JSON keys, integer geometry and no additional fields.
- Keep the five pages and every required component exactly once on its own page. The same navigation controls appear on each page. Rectangles can touch edges but cannot overlap.
- Use six-digit hex colours. For layouts without artwork, keep background and panel channels at 90 or lower. Keep text printable and within 48 UTF-16 units. Some visual properties are simulator previews.
- Check every page with different languages and states. Hidden features may appear when the printer configuration changes.
- Review validates the submitted data again. A successful local check does not install a theme or guarantee acceptance. Submit no programs, credentials or printer files.

To migrate an older Studio project, open it in the current editor, inspect each page and export again. Unsupported older preview pages may return to their default layouts. Keep your original project.

## Settings order
The settings component accepts an optional order array. Use each integer from 0 through 18 exactly once. Omit the field for standard order. Factory reset is outside this array.

In order, IDs represent Appearance, FluidU1 Labs, Display, Screen lock, Language, Time zone, Account, Wi-Fi, Ethernet, LAN mode, Quiet mode, Print preferences, Device calibration, Maintenance, Export time-lapse, Updates, About, System status and Terms of service.

## Navigation sizing
Use FluidThemes.rail(project, "Home", 44, 44, 8, "middle") to return a new project with the Home button order on every page. Choose top, middle or bottom. Width accepts 44–56 px, height 40–64 px and gaps 0–30 px. Five buttons plus four gaps must fit in 320 px. Invalid input leaves the original unchanged.

## Preview and printer

The size field controls the Studio text preview only. FluidU1 uses its own fonts for the printer language. The active tool uses automatic contrast and the active navigation icon uses the accent. Print action labels and their text colours stay under printer control. An imported actions block retains its original ink and size fields for round trips. Changing those values has no effect on its preview or the printer.

## Home navigation on both sides

In Design, open Home and choose **Both sides** under Reset Home layout. This resets Home positions and sizes, keeps the colours and puts three shortcuts on the left and two on the right. Drag individual layers afterwards. Undo restores the previous layout. Choose **Side rail** before applying global rail sizing or switching sides. Other pages keep their layouts.

Use FluidThemes.homeLayout(project, "split") for this preset. The "left" and "right" options reset Home with a single rail. Each returns a new project.

## Swap positions

Select a toolhead or another component. **Swap with** lists compatible positions on the same screen. The two components exchange their rectangles in one undoable step. Each keeps its function, colours and corner radius. Swapping T0 and T3 only moves their controls. It never changes the printer numbering.

For navigation choose **Swap on this screen** or **Swap on all screens**. The latter exchanges the two destinations within each page's existing layout. Use FluidThemes.swapSlots(project, "Home", "head0", "head3") or FluidThemes.swapSlots(project, "Home", "nav0", "nav4", true). Invalid swaps throw without modifying the input.

## Replace a colour

Choose **Replace colour** in Design, then select Surfaces or Text and icons. Choose a screen scope and an existing swatch. Pick a replacement to see how many layers will change. Apply records one undo step. Escape cancels. Surface opacity, positions and other colours stay unchanged. The colour shown for dark text includes the automatic legibility adjustment. The project keeps the requested colour.

Use FluidThemes.replaceColor(project, "fill", "#35424c", "#103442", "Home") to return a new project and the number of matching layers as {project, count}. Omit the page for all screens. The "ink" option excludes print action captions. Matches use the original colour before opacity or contrast adjustments. Device status indicators and selected controls retain their own contrast rules.

### Horizontal navigation on Home

Use FluidThemes.homeLayout(project, "top") or FluidThemes.homeLayout(project, "bottom"). Both return a copy with a horizontal navigation bar and compact tool cards. Other screens retain their own layouts. The minimum tool height is now 50 px. Cards below 58 px use a tighter arrangement for the tool number, temperature and status marker. Use the matching LAB19 or newer renderer for compact cards. Earlier renderers may reject them.

### Vertical tools on Home

FluidThemes.homeLayout(project, "toolsLeft") and FluidThemes.homeLayout(project, "toolsRight") put all four tools in a column and the navigation bar above the other cards. Widths from 68 through 96 px require a height of at least 68 px. At 97 px and above the minimum height remains 50 px. Use LAB20 or later for narrow tools. Always validate before sharing a project with a reviewer.

### Tool order across layouts

Studio passes true as the third argument to homeLayout to retain the current tool order. The axis with the larger spread of top-left positions determines the order. A tie uses left to right. Tool colours and actions stay with their tool. Omit the argument for the original numbered preset order.

## Check contrast

Call `FluidThemes.contrastPlan(project)` on a valid project. It returns a separate project and an array named `changes`. Each entry identifies a page and component and supplies the effective surface, current and suggested foreground colours, and the two contrast ratios in `from` and `to`. The original stays unchanged.

Studio checks the blended surface against normal text and icon colours, including RGB565 rounding. It lightens colours toward white until the estimated ratio reaches 4.5 to 1. Protected print actions, selected states, photos and printer-controlled labels are outside this check. Review the final design on the intended display.

## Home headings

Optional integer `headingUnits` on nozzle, temperature and filament sets title scale in sixteenths from 12 to 16. Omit for full size. The separate `size` property affects the editor only.

### FluidU1 Labs order

The Settings panel accepts an optional `labsOrder` array. Use each integer from 0 through 27 exactly once. Omit the field for the standard order. A custom order requires renderer 23. Missing features are skipped and safe start keeps its reserved position. These numbers identify layout roles only.

In order from 0 through 27 the roles are Plugins, Printer options, Spoolman, RFID, BMCU-Klipper, Notifications, FTP Servers, FluidU1 Remote, FluidU1 Android, Remote help, Audio, AI Connect, Tailscale, OctoEverywhere, Codex Voice LAB, Bed mesh, G-code Viewer, Exclude Object LAB, YouTube LAB, External Display, Screen recorder, FluidU1 Vision AI, Timelapse, Top Cover, DIY chamber heater, Filament queue, Storage and Games.

### Check printer support

Call `FluidThemes.compatibility(project)` on a valid project to get `minimum` and `reasons`. The minimum is a theme renderer level, independent of the FluidU1 release number. A null value means no additional layout level is requested. Each reason pairs a level with a description. This report is for preview only. Submit the original project unchanged. The catalog calculates requirements independently.

### Rearrange Print rows

Use `FluidThemes.arrangePrint(project, id, direction)` with a Print component ID and `up` or `down`. It returns a validated copy. The preview and progress move together. For `thumbnail` or `progress`, use `flip` to exchange their horizontal positions. The function preserves sizes, button identities and gaps. Invalid moves throw without changing the source project.

### Motion groups

Use `FluidThemes.arrangeMotion(project, "pad")` for XY and Z or `FluidThemes.arrangeMotion(project, "step")` for coordinates and step size. The result is a separate validated project. Interleaved groups and conflicts with other controls are rejected.

The `automatic` array from `contrastPlan` lists page and id for each normal white entry that may inherit a printer colour. Treat these as unmeasured. Protected print action captions are excluded from both arrays.

### Import one screen

Use `FluidThemes.importScreen(project, source, "Motion", "layout")` for component geometry or pass `"full"` to include screen styles and ordering. The function matches IDs, validates both inputs and the result, and returns a separate project. Global colours stay with the destination.

### Plugins

The Settings panel accepts an optional pluginOrder permutation of 0 through 6. The default sequence is PrismFlow, BMCU-Klipper, Spoolman, RFID, DIY chamber heater, Snapphonic and Bespok3D. A changed order requires renderer level 24. Unavailable rows are skipped and recovery stays last.

## Live type and secondary panels

These optional settings require renderer 26. Omit unused settings to preserve compatibility with older renderers. The total artwork budget still applies.

Use `FluidThemes.art.viewStyle("Details")` for a fresh set of defaults. Store complete entries in `project.art.views` under the exact scene name. The array `FluidThemes.art.viewLimits[scene]` lists minimum X, maximum X, minimum Y, maximum Y and whether flipping is supported. Changes apply to supported groups of elements. Labels and their tap areas move together.

| Scene | X | Y | Flip |
| --- | --- | --- | --- |
| Details | −8 to 8 | −8 to 8 | Thumbnail and materials |
| Labs, Plugins, Panels | 0 to 12 | −4 to 4 | Side of Close on supported panels |
| Dialogs | −28 to 28 | −32 to 32 | Disabled |
| Keyboard | 0 to 6 | 0 to 6 | Disabled |
| Assistant | −16 to 16 | −2 to 2 | Status and log layout |

Each entry has integer `x` and `y`, Boolean `flip`, integer `radius` from 0 to 18, plus six-digit hex colours `surface` and `edge`. Use a maximum of 90 per surface channel to keep native labels legible. Keyboard X and Y control gaps. System-owned dialogs preserve their original positions and actions. Omit the whole views object if there are no entries.

For `project.art.font`, use the Studio Type panel to generate the following fields.

| Field | Format |
| --- | --- |
| name | Non-empty display name, up to 48 UTF-16 units |
| targets | Sum the desired groups. Temperatures 1, print time and progress 2, file names 4, panel titles 8. Use 1 to 15. |
| chars | Up to 192 unique characters sorted by code point, including all ten digits. Allowed ranges are U+0021–007E, U+00B0, U+00C0–024F and U+0370–052F. |
| widths | One integer from 1 to 32 per glyph, in the same order as chars |
| alpha | Base64 of consecutive 32 × 36 single-channel 8-bit alpha masks in row order. Each glyph must contain a visible pixel. |

The printer keeps its native text metrics and supplies missing characters. A font applies to selected live labels. Confirm that you can redistribute the glyphs. Review the exported font name along with your graphics. Exported projects contain no original font files.
