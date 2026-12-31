# FluidU1 Theme Studio · Creator SDK

**FluidU1 Theme Studio 2.0 compatibility.** Check the minimum renderer in the SDK panel before previewing. Features marked 28 require a printer build with renderer 28 or later. A matching firmware version alone cannot confirm support. The original FluidU1 1.0.19 release supports renderer 26. For that release, keep the minimum shown in the SDK panel at 26 or below. Renderer 27 features require a newer printer build. Keep your original JSON before editing. The Plugins order retains the old Bespok3D slot for older builds. New builds skip it.

Design visually by opening **index.html**. No account, printer or developer tools are needed. To generate projects from your own design tools, use **sdk.js**. It works offline and has no package dependencies.

## Explore Signal

Use `sdk.signalFocus()` for larger Home controls and a right-hand progress ring. In the editor, choose **Explore Signal → Signal Focus**. Both layouts follow the printer’s tool numbering preference.

On **Home**, select **Explore Signal…** to browse the six previews offline. Choose **T0 – T3** or **T1 – T4** to match your printer. This changes preview labels for the session only. It never changes tool IDs or the exported design. **Keep my project** closes the preview and restores the previous numbering. **Open Signal project** loads the example into the editor. Use **Undo** to restore your previous design. The printer needs renderer 28 or later to display this example.

Open **Artwork & motion → UI** to edit the live fields underneath the three Home cards. Drag a field or its lower corner to align it with nearby controls. Hold **Alt** to place it by the pixel. The sample print shows 62% progress and a scheduled pause. It sends no commands.

The SDK returns an independent copy on each call. To save an editable project from the folder containing the SDK, run the following in a new Node.js script.

```js
const sdk = require("./sdk.js");
const project = sdk.signalExample();
require("node:fs").writeFileSync("Signal.json", sdk.serialize(project), {flag: "wx"});
```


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

### Imported icons

Use a plain SVG with a viewBox and paths. In an icon, `currentColor` resolves to off-white or the selected dock ink for an active icon with a custom dock palette. The editor accepts a root `display:block` style and discards it. Convert other styles and text to paths. Only raster pixels reach the printer.

Choose **Icon tint** to recolour every frame while preserving transparency. **Use one colour** applies the displayed colour even if it is already selected. Undo restores the original colours. In the SDK, use `const copy = FluidThemes.art.tintIcon(icon, "#D4FF33")` to create a new layer without modifying the original.

### Data rules

- Use the exact fields returned by the helpers. A decoration uses an empty role and normal state. Its position is its upper left corner. **All** applies to the five main pages and Details. Finishes and icons require a main screen and a matching role, with x and y both zero. They are centred and clipped to the control. Keep the print actions under device control.
- Create one finish or icon per control and state. Icon roles range from nav0 to nav4, with up to 48 × 48 pixels. Supply a normal icon before adding alternatives. Finishes use kind `skin`. Square corners use shape `round` with radius `r` set to zero.
- For shape `pixels`, set `rgba` to standard base64 of straight RGBA bytes in row order, starting at top left. Append frames before encoding. Other shapes require one frame and an empty rgba string. The six-digit hex fields a and b define the body and edge colours.
- Use one to five keys in ascending order. Each holds time in thousandths, integer X and Y offsets and opacity from 0 to 100. Start at time 0. Keep all poses inside the canvas. Only decorations can have nonzero offsets. The final pose is held. A still layer needs one key and one frame.
- Loop duration is 100 to 30,000 ms. Bed temperature maps 0–120 °C, active nozzle maps 0–320 °C and progress maps 0–100% to the timeline. Printing, paused, bed heating, idle and complete use the endpoints. These simulated or live values only drive visuals.
- Transition duration is 80–500 ms. The frame rate is 1–15 with an 8 fps ceiling on decorative motion while printing. Use up to 24 frames per layer, 96 layers total and 2 MiB of compiled theme data. Keep each scene within 360,000 pixels and four moving layers totalling 65,536 pixels. Check the budget before adding more frames.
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

Basic secondary panels and one standard face use renderer 26. The extensions in the renderer 27 section require a matching or newer printer build. Omit unused settings to preserve compatibility with older renderers. The total artwork budget still applies.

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
| targets | Sum the desired groups. Temperatures 1, print time and progress 2, file names 4, panel titles 8, card headings 16, buttons 32 and remaining page text 64. Use 1 to 127. |
| chars | Up to 192 unique characters sorted by code point, including all ten digits. The original ranges are U+0021–007E, U+00B0, U+00C0–024F and U+0370–052F. See additional ranges below. |
| widths | One integer from 1 to 32 per glyph, in the same order as chars |
| alpha | Base64 of consecutive 32 × 36 single-channel 8-bit alpha masks in row order. Each glyph must contain a visible pixel. |

The printer keeps its native text metrics and supplies missing characters. A font applies to selected live labels. Confirm that you can redistribute the glyphs. Review the exported font name along with your graphics. Exported projects contain no original font files.

### Private themes on your printer

`FluidThemes.usbPreview(project)` validates a project and returns a Uint8Array. Save the bytes as `FluidU1.preview`. Keep your editable JSON project and a backup of this file. When the browser supports SHA-256, Studio shows the first 12 hexadecimal characters after export. Hover over **USB / Deck** to see the last export ID again. It describes the exported bytes, so export again after editing. Compare it with the ID on the printer before trying a Deck preview.

1. With the printer idle, choose **Themes → Installed → USB** or send the file from **FluidU1 Deck → Appearance → FluidU1 Theme Studio**. For a network transfer, tap **Reload** in Installed and check the 12-character ID before tapping **Deck** within two minutes.
2. Open Home so the printer can display the theme. Return to Themes and select **Keep** within the separate two-minute trial. **Undo** or a timeout restores your previous look.
3. On supported firmware the private theme appears as **Active** in Installed, with the first 12 hexadecimal characters of its SHA-256 digest. It stays on this printer across restarts without a public gallery submission. After switching to a signed gallery theme, find your private file by its ID in **Installed**. Select **Try**, open Home and choose **Keep** to return to it offline. The printer saves one private theme. Keeping another private design replaces it. **Default** clears the private copy. Save your editable project separately.
4. Older firmware may only offer temporary previews. A private file does not become a signed gallery package.

## Renderer 27

Use `art.design` for optional choices. The two order lists and free shortcut rectangle use arrays. Other fields take integers. Omitting a key restores the default of 0. Check the result with `FluidThemes.validate(project)` and `FluidThemes.compatibility(project)`.

| Field | Choices after default |
| --- | --- |
| heading | 1 accent, 2 muted |
| value | 1 compact, 2 large when the temperature fits |
| chip | 1 pill, 2 square |
| marker | 1 bar, 2 dot |
| spool | 1 smaller, 2 outline |
| labels, bounce, slide | 1 enable each behavior separately |
| shortcut | 1 left, 2 icon, 3 below nozzle, 4 below temperature, 5 below filament, 6 free position |
| files | 1 small thumbnails, 2 roomy rows, 3 separate file cards |
| settings | 1 compact, 2 roomy, 3 category tiles |
| heatGrid | 1 arrange the six print temperatures in three columns |
| saver | 1 reuse a still full-screen Home background behind a clock |
| tileStyle | 1 dark with colour icons, 2 dark with accent icons |
| dockSize | 1 smaller, 2 larger localized captions |
| tileCorners, heatCorners, fileCorners | 1 square, 2 radius 10, 3 radius 20 |

**Position and interaction.** Use 98 px or taller for Home nozzle, temperature and filament cards. A detached shortcut needs a clear strip 37 px high below the card. Only the built-in Other action is available. Print regions remain editable. Files and Settings retain their viewport bounds and native scrolling. Use the existing order controls for Settings.

For shortcut 6 set `other` to [x, y, width, height]. The rectangle must fit the 480 × 320 screen. Width is 84–220 and height is 36–80. Remove this array for other placements. If another control overlaps or a job card is active the shortcut stays in the bed row.

**Independent cards.** Prefix Heading, Align, Value, Inset and Footer with nozzle, temperature or filament. Heading accepts 1 accent, 2 muted or 3 white. Align affects the title and value. Footer sets the bottom row independently. Choose 1 left, 2 centre or 3 right. Value accepts 1 small, 2 medium or 3 large within the space available. Inset adds 0–8 pixels at each side of the text. Tool actions and their touch targets stay in place.

**Order.** tileOrder and heatOrder are six-element permutations of the integers 0–5, read left to right across each row. Category IDs correspond to Personalization, Network, Printer, Information, System and FluidU1 Labs. Temperature IDs correspond to T0, T1, T2, T3, Bed and Chamber. Change an item in the Studio position list to swap it with the previous occupant.

```js
project.art ??= FluidThemes.art.create()
project.art.design = {
  temperatureHeading: 1, temperatureAlign: 2, temperatureValue: 3,
  filamentFooter: 2, chip: 1, labels: 1, slide: 1, bounce: 1,
  settings: 3, tileOrder: [5, 4, 0, 3, 1, 2], tileStyle: 1,
  heatGrid: 1, heatOrder: [4, 5, 0, 1, 2, 3], files: 3
}
```

**Typography.** Keep the first face in `art.font` and add one to three more in `art.faces`. Each target bit can belong to only one face. Set `hd: true` for 64 × 72 cells with widths from 1 to 64. Omit hd for standard cells. Unsupported characters use native glyphs. Native text metrics still govern line breaks. The 64 group covers remaining labels and provides a fallback for unassigned groups. Newly created button labels and dialogs within the main screen are included. External system screens, unsupported glyphs and text drawn directly as graphics keep native rendering.

Additional supported code point ranges include U+05D0–05EA, U+0621–063A, U+0641–064A, U+0660–0669, U+0E01–0E2E, U+0E50–0E59, U+1E00–1EFF, U+3041–3096, U+30A1–30FA, U+4E00–9FFF and U+AC00–D7A3. Use a short subset for larger scripts. Native shaping and glyph availability vary by locale. The per-face limit remains 192 glyphs including digits. Across all faces the compiled theme must stay within 2 MiB.

Create decor layers with scene `Saver` to replace the Home background option behind digital, analog and flip clocks. The clock stays functional and independent of artwork. All rendering limits above apply.

## Component colours and layout compatibility

Renderer 28 supports an optional `art.design.paint` array of five opaque `#RRGGBB` colours in this order.

1. Other background
2. Other text and icon
3. Active navigation background
4. Active navigation icon
5. Active navigation label

Set `slide` to 1 for the filled navigation marker. Omit `paint` for the classic marker. Projects with artwork can reduce the bed width to 320 px. Try **UI > Place Other beside bed** on a standard 408 px bed card. The printer can relocate the shortcut or restore it inside the bed bar when the proposed rectangle is occupied.

### New controls after a firmware update

Older themes keep working when the printer adds settings. The printer places unknown settings in their original style after the themed entries in their group, before destructive actions. A new category appears under System in the five-group layout.

On free-layout screens, firmware controls registered for automatic placement keep their original position when it is free. Otherwise the printer chooses the nearest free position that fits the entire control. If the additions cannot fit together, the affected page uses its native layout. Other pages keep the theme. Decorative readouts yield to native controls.

You do not need to rebuild a theme to access these controls. A newer SDK is needed to customize them individually. A theme cannot enable disabled commands or override printer safety checks.

## Live printer fields

Open **UI** in the artwork editor and select Home, Print, Motion, Files or Settings. Choose **Compact cards and add field** on Home. On the other four screens, **Compact dock and add progress ring** shortens five standard tabs to leave a square below them. Drag the field or enter its bounds. Undo restores the field and the dock together. The editor uses sample values. The printer reads local status.

### Navigation and action buttons

For a fixed physical slot, use sources 10–13 for measured temperatures, 14–17 for targets or 18–21 for filament names. Each group starts with inlet 1. For example, source 21 always follows inlet 4, whether the display calls it T3 or T4. In MCP use `Slot 4 filament`. The selection on Home has no effect on a fixed binding.

Choose **Compact dock and add button** on Print, Motion, Files or Settings to insert an icon below a standard side dock. On Home use **Compact cards and add button** for a labelled shortcut. Choose the destination under **Button action**. Every main screen supports Home, Print, Files, Settings and Move. Use the page identifier `Motion` for the screen containing axis controls and the action `Move` to open it. File details and nested file views keep their native controls.

Only Home accepts Load filament and Pick up. Only Print accepts Pause and Stop. Pause cannot resume a paused job. Availability checks and confirmations stay with the printer. For a button use a name from `FluidThemes.art.actions` as `action`, set `source` to 0 and disable the bar and ring. Labelled buttons need at least 84 × 32 px. Compact buttons need at least 56 × 56 px and use the printer’s icon. The twelve-entry limit applies across all screens, including buttons.

Renderer 28 accepts up to twelve entries in `art.design.metrics`. Example for an open area below a compact nozzle card

```json
{"page":"Home","source":0,"x":64,"y":176,"w":124,"h":32,"size":0,"radius":8,"fill":"#20252b","ink":"#ffffff","bar":false}
```

Source indices follow `FluidThemes.art.signals`, starting at zero. They select nozzle temperature, bed temperature, progress, layer, remaining time, filament, file name, state, nozzle target and bed target. Use sizes 0, 1 or 2 with at least 24, 32 or 48 px height. Minimum width is 44 px. Only progress supports a bar or an optional `ring`. A ring needs a square of at least 56, 72 or 96 px for the chosen size. Turn off the bar before enabling a ring. Controls always have priority. An overlapping field is skipped.

### Build a shortcut with touch feedback

Save this as `shortcut.cjs` next to `sdk.js` and run `node shortcut.cjs`. The Signal example already reserves space for three live fields. Keep progress and layer, then replace the status field with a Files shortcut. The amber line under the shortcut fades after a tap anywhere on an enabled control on Home.

```js
const sdk = require("./sdk.js");
const fs = require("node:fs");
const project = sdk.signalExample();
const fields = project.art.design.metrics;
const slot = fields.find(f => f.page === "Home" && f.source === 7);
slot.source = 0; // Required for action buttons
slot.action = "Files";
project.art.layers.push({
  ...sdk.art.layer("Home"), name: "Touch line",
  x: slot.x, y: slot.y + slot.h + 1, w: slot.w, h: 4, r: 2,
  a: "#ffa047", b: "#ffa047", driver: "tap", duration: 480,
  keys: [[0,0,0,100],[300,0,0,100],[1000,0,0,0]]
});
const preview = sdk.usbPreview(project);
fs.writeFileSync("Shortcut.json", sdk.serialize(project), {flag:"wx"});
fs.writeFileSync("FluidU1.preview", preview, {flag:"wx"});
```

Open `Shortcut.json` in Studio to edit the result. Select the line under **Motion** and choose **Test event**. Decorative layers respond across the screen. To scope an effect to a single standard button, use a skin or icon bound to its role. Testing that layer also plays the shared screen effects. A shortcut that opens another page can leave before the effect finishes. No preview is sent automatically.

## Print card and category colours

In **UI**, choose **Print progress → Hero ring · left** or **Hero ring · right** to replace the standard progress bar. The card keeps the existing printer actions. Use the ring on the card or a separate live progress field, depending on where the indicator belongs. The hero uses the navigation fill and icon colours when present. A low contrast pair automatically switches to dark or white lettering.

Choose **Tile colours → Individual** to enable the category hub and temperature grid. Colours stay with the category or heater when moving a tile. The editor offers one colour per category and one stripe per temperature tile.

For SDK projects set `art.design.hero` to 0 for the standard bar, 1 for the left ring or 2 for the right ring. The optional `art.design.tiles` array takes twelve opaque #RRGGBB values in this order.

* Personalization, Network, Printer, Information, System, FluidU1 Labs
* T0, T1, T2, T3, Bed, Chamber

Set `settings` to 3 and `heatGrid` to 1 to display both sets. These options require renderer 28.

## Animated clock artwork

Renderer 28 accepts `loop` for Saver decor. Each key is [time per thousand, X offset, Y offset, opacity percent, scale percent, rotation degrees]. Four-value keys retain the defaults of 100 percent scale and zero degrees. Use 25–150 percent and −360 to 360 degrees. Transforms pivot around the image centre. Use equal first and last poses for a seamless loop, or make one full turn. Motion is bounded by the rotated footprint, so trim transparent margins before importing. Other scenes retain four-value keys.

Set `art.design.particles` to 0 for none, 1 for snow, 2 for stars or 3 for both. The clock, sleep timeout and wake input stay under printer control. Saver artwork can pause independently of the clock.

### Editable lettering

In Artwork, choose **+ Text**, then choose the weight and optionally set **Last word** to italic with its own colour and size. Select the layer in Design and use **Edit lettering** to revise it. Edits fit the text to the canvas and recalculate the layer dimensions. Replacing it with an image discards the editable text.

Keep the project file for later edits. The optional lettering record belongs to the project only. Loading a project restores the rendered pixels. To revise imported typography, reload the same font locally or choose System sans. The editor does not store a font file or path in the lettering record. A printer preview contains only the rendered layer.

### Live controls through MCP

Read the available signals and actions from `theme_profile.live`. Inspect the current project revision, then send edits with `theme_propose`. This example shortens a default Home card and adds a shortcut below it.

```json
[
  {"op":"control","page":"Home","id":"nozzle","h":98},
  {"op":"live","page":"Home","action":"Files","x":64,"y":176,"w":124,"h":32}
]
```

For a readout replace `"action":"Files"` with `"signal":"Bed temperature"`. Use exactly one binding. Progress supports `format` values `label`, `bar` and `ring`. Rings must be square with sides of at least 56, 72 or 96 pixels for size 0, 1 or 2. Live fields support fill, ink, radius and size. The project limit is 12 across all screens.

Use `theme_inspect.live` for the global index and predicted slot. A null slot means no room. A physical printer can reserve more space for native controls. Supply an index to replace a complete field, or use `{"op":"removeLive","page":"Home","index":0}` to remove it. Indices shift after removal. Review the proposed layout before applying it. These operations only edit themes. They cannot invoke a printer action.

### Filament status sticker

Set Status to Sticker, then choose Custom under Sticker colours. In a project file, the optional five colours in art.design.sticker are loaded background, loaded text, shared outline, empty background and empty text. Each is a six-digit RGB colour with a leading #. Choose contrasting text for both states. The sticker stays level on compact cards or when tilting would overlap details. The palette uses renderer 28 and works independently of dock colours.

### Heading styles

In Artwork → UI → Headings, select Uppercase cards (4) for the three Home card titles or Uppercase cards + italic titles (5) to also accent the last word of section titles. Both require renderer 28. Individual title colour settings still apply. The printer uses localized headings and keeps the original title if a conversion is unavailable or too wide. This setting does not change file names or filament names.

### Simulate Home tool controls

Choose Simulate → Home → Ready. In Tool simulation, choose an active cold tool, a parked tool, an active tool ready to feed, or missing status. Select another tool to check its row. The two-line control shows the tool state and available action. A ready hot tool shows separate Retract and Extrude controls. A cold or parked tool shows Load / Unload. In artwork themes on renderer 28, give the Home feed area at least 252 × 88 pixels to show disabled Retract and Extrude labels below Load / Unload while parked and idle. Make room by moving any overlapping live fields first. Smaller layouts keep the single loading button. This selection is local to the simulator and never enters a theme. Firmware always decides whether an operation is available.

### Orbit screensaver

Select Saver in the artwork editor and choose **+ Orbit scene**. The orbit, pilot, reflection and title use all four motion slots. Replace the pilot with your own logo using **Replace graphic…**. Select the title and use **Edit lettering** to change it. Adjust the reflection to fit your logo or remove it to free a motion slot. The layout leaves space for the digital clock. Check placement again if you change the clock style. Undo removes the entire preset in one step immediately after insertion. If the scene exceeds the motion budget, the editor keeps the previous design intact.

### Recover a hidden field

In the artwork editor, open UI and look under Live printer data. If a control occupies the same area as a field or action, the editor offers the nearest free position with the same dimensions. Select **Move … to free space** to accept it. Undo restores the previous position. With no suitable opening, resize the field or make room first. The printer always gives its own controls priority.

In the SDK, `FluidThemes.art.nearestLiveSlot(project, index)` uses the index in the complete metrics list. It returns an available [x, y, width, height] in the project layout or null. It leaves the project unchanged. Additional controls specific to the printer can still reserve space at runtime. MCP proposals that hide a previously visible field are rejected. Move the field and adjust nearby controls within the same proposal.

### Place printer data over artwork

Open **Artwork & motion → UI**, select a live field and adjust **Field background %**. At 0% the image underneath shows through completely. The value, progress bar or ring stays visible in the selected ink colour. Check contrast across all frames of animated artwork.

The optional field property `opacity` accepts integers from 0 to 100. Omission means 100. The MCP live edit accepts the same property for data fields. Action buttons always have solid backgrounds and reject this property. The MCP layout overview approximates transparency against the page colour. Use the full editor for artwork preview.

### Animate a layer when data changes

Choose a layer in **Artwork & motion → Motion**, pick a driver and set its keyframes. Event drivers play once per change. The first reading sets the baseline. Use `open` for an entrance animation or `tap` for press feedback. On the screensaver use still or loop.

| Driver | Starts when |
| --- | --- |
| `bedChange`, `nozzleChange` | Measured temperature changes. A different selected nozzle also triggers nozzleChange. |
| `bedTargetChange`, `nozzleTargetChange` | The requested temperature changes. |
| `slot1TemperatureChange`, `slot1TargetChange`, `slot1MaterialChange` | The measured temperature, target or filament changes at inlet 1. Replace 1 with 2, 3 or 4 for another inlet. |
| `progressChange`, `layerChange` | The percentage or layer number changes. |
| `remainingChange` | The estimate changes by at least one displayed minute. |
| `materialChange` | The selected material name changes. Two tools with the same material use the same value. |
| `fileChange` | The active filename changes. |
| `stateChange` | The job changes state. |

For a short layer indicator, try `driver: "layerChange"`, `duration: 500` and `keys: [[0,0,0,0],[180,0,0,100],[1000,0,0,0]]`. A repeated reading leaves the animation alone. The printer evaluates the trigger locally. The theme receives no script access or filesystem access.

### Animate a custom screensaver logo

In **Artwork & motion**, select **Saver**, import a single image with **+ Saver logo** and open **Motion**. Choose **Split logo…**, place the divider between the symbol and the lettering and choose **Split with shine**. A single reflection crosses both halves after they meet. **Split and animate** keeps just the two entrance animations. **Sweep shine** adds a reflection to an unsplit image.

The SDK uses the same operations. With a single-frame bitmap at index 0 of the project's artwork, choose a divider in pixels from its left edge. Both parts must contain visible pixels.

```js
const art = project.art;
const cut = Math.round(art.layers[0].w / 4);
const pair = FluidThemes.art.splitLogo(art, 0, cut, true);
art.layers.splice(0, 1, ...pair);
```

Omit the last argument for motion alone. To keep the image whole, use `art.layers[0] = FluidThemes.art.shine(art, 0)` instead. Each helper returns new layers and leaves the input untouched. Errors leave the original intact. The split uses two of the four animated layers available per screen. Shine uses 10–20 baked frames depending on space. Keep the two durations in sync to preserve the sweep. Save a copy of the original project for later changes to the divider.
