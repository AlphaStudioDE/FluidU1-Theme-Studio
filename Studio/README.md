# FluidU1 Theme Studio

**FluidU1 Theme Studio 2.0 compatibility.** Check the minimum renderer in the SDK panel before previewing. Features marked 28 require a printer build with renderer 28 or later. A matching firmware version alone cannot confirm support. The original FluidU1 1.0.19 release supports renderer 26. For that release, keep the minimum shown in the SDK panel at 26 or below. Renderer 27 features require a newer printer build. Keep your original JSON before editing. The Plugins order retains the old Bespok3D slot for older builds. New builds skip it.

Open **index.html** in a current desktop browser. This folder runs offline. Keep the HTML, CSS and both JavaScript files together. Try the included Graphite and Marine projects with Open.

See [Creator SDK](SDK.md) for the optional command line tools. No programming is required to use Studio.

## Design with an AI assistant

Open **AI · MCP** to pair a local MCP client. You can keep using the editor without connecting anything. Live review works in desktop Chrome and Edge with Node.js 22 LTS or later.

1. Extract the Creator Kit into a private, writable folder outside cloud sync. Open **Studio/index.html** to use the included SDK. In the desktop app or standalone HTML, choose **AI · MCP → Save sdk.js** and enter its full path in the panel.
2. Choose **MCP JSON** or **Codex TOML** and copy the entry into your client’s MCP configuration. Keep your other servers. If your client cannot find Node.js, run `node sdk.js config` or `node sdk.js config toml` in the SDK folder for a configuration with both absolute paths.
3. Start the server in your client. Choose **FluidU1-MCP** beside **sdk.js** when Studio asks for a folder. Grant access only to that folder. If several sessions appear, ask the client to run `studio_status` and match the eight characters.
4. Choose **Read only** for advice or **Propose edits** to receive designs. Click **Connect**. Ask your assistant to “move the Home navigation to the bottom, use a mint accent and keep the filament controls readable.”
5. Click **Review AI**. Compare the affected screens and check the change list. **Reject** leaves the design untouched. **Apply changes** makes one edit, so **Undo** restores the whole previous design. Save your project when ready.

**What you share.** The client receives colours, geometry, public control names, a numbered layout map and design checks. Project names, custom text, original images and fonts stay out of these replies. An AI client may send the information it receives to its provider. Give it only the access you want it to have. Other tools enabled in your client have separate permissions.

**Disconnect** ends access and clears pending changes. Closing the panel keeps your connection active. Opening another file or reloading the editor ends it. If the editor stops responding to MCP, bring the tab to the foreground and check the connection before retrying. After upgrading, export the matching SDK again and restart the client. If the browser does not support local folder access, use [SDK file mode](SDK.md#local-mcp-tools).

## Update when FluidU1 changes

The version beside **SDK** is the firmware this editor targets. It does not read your printer. In **About FluidU1** on the U1, find the installed version and enter it under **SDK → FluidU1 version on your printer**. An identical version tells you the two labels match. The minimum renderer shown above that field tells you which theme features your project needs.

1. Choose **Save project** for each design and keep the JSON. Disconnect any MCP session. A browser draft can stay behind when you change files or browsers.
2. **Desktop with signed updates** — restart the app and check **SDK**. A failed check keeps the last verified edition. If you see a different target version, use the matching Creator Kit when available. Installing firmware alone does not replace software on your computer.
3. **Offline, standalone HTML or Web ZIP** — extract the complete Creator Kit or Web ZIP into a new folder. Open **Studio.html** in the kit or **index.html** in the web folder. Keep the old folder until the new copy works. Never mix individual editor files from different downloads.
4. Open your saved JSON. Review any migrated screens and check **Simulate → Print** including pause, completion and alerts. Save a new copy. If the editor cannot migrate the file, keep it and use the earlier version to export a supported project.
5. For **AI · MCP**, refresh the [SDK and client configuration](SDK.md#updating-the-sdk) as well. A client still using the older SDK may be absent from the session list.

For example, after a printer update from 1.0.18 to 1.0.19, use the kit targeting 1.0.19 once published. If multiple kits target that firmware, choose the newest Studio revision for it. If the printer lacks the Themes gallery, matching the version by itself will not add that feature.

## Stay compatible

Select **SDK** in the top bar to see the target FluidU1 release, the minimum renderer for this project and the update status. Save the GUI profile from the same window. In the desktop app and standalone HTML you can save the matching SDK here as well. The offline web folder already contains sdk.js. Under **Artwork & motion → Panels → Panels**, pick Audio or Storage to preview how the same style looks in both.

Launch the desktop app with `--offline` to skip the update check for that launch. The standalone HTML and browser folder always work offline.

**Save project** downloads a portable copy. Browser drafts belong to the current browser and location. Save before switching from an older app, clearing browser data or changing computers. Open converts the original placeholder layout in memory. Review the rebuilt screens before saving a new file. You can undo the import.

## Make it yours

Start in **Design**. Choose a main screen, select a control and open **Artwork & motion**. Try **Aurora** for smoked glass, **Porcelain** for a pale bevel or **Afterglow** for a glow. These presets replace the normal finishes on one screen. **Cancel** discards your changes. **Apply design** returns to the layout editor with a single undo step.

| To change | What to do |
| --- | --- |
| Corners and silhouettes | Use radius 0 for square corners. Raise it for rounded corners. Choose **+ Finish** for a cut corner, ellipse, hexagon or diamond. |
| A button | Bind a finish to its control. Pick normal, pressed, active or disabled. Use **Duplicate** to create the next state and review it in the State selector. |
| Navigation icons | Select a navigation button and choose **+ Icon**. Import a PNG or simple SVG or build a shape. Create the normal icon first. **Copy icon to all screens** updates that destination across the five main screens. |
| Wallpaper | **+ Wallpaper** crops the centre of a picture to fill 480 × 320. **+ Media** keeps the full picture within its frame. Reduce surface opacity where you want the background to show through. |
| Decoration | Drag over the preview to position the selected layer. Raise or lower it in the stack. Screen-specific layers can overlap other artwork. **All** covers the main pages and file details. |
| Lettering | In **Type**, choose a local TTF, OTF, WOFF or WOFF2 file, set the text, colour and size, then choose **Add lettering**. Only the rendered letters travel with the project. Recreate the layer to change its wording. |
| Movement | In **Motion**, choose a driver. Drag the playhead, add poses and adjust position or opacity. Try Breathe, Drift, Shimmer or Fade in. Use Play to check a loop and **Test transition** to try a page entrance. |
| A sequence | Import an animated GIF or WebP in a browser with ImageDecoder. Or select numbered PNG files together. Frames play evenly over the cycle. Use a smaller media layer for animation. |

Finishes and icons follow the control. Only decorative layers can move independently. That keeps the visible controls aligned with the tap targets. Glass, reflections and shadows are baked into the artwork. Glass does not blur moving content behind it.

### Plan for the printer

Watch the meters below the preview. Theme size is an estimate of the compiled visual data. Motion counts moving pixels on the busiest screen. Overdraw counts all the layer areas on a screen, including alternate button states. Remove unused variants or shrink images to regain space. A full-screen 480 × 320 image costs 600 KiB for one frame. A 32 × 32 icon costs 4 KiB per frame.

- Keep up to 96 layers. Each screen can use four moving layers totalling up to 65,536 pixels. The combined area per screen is limited to 360,000 pixels.
- Include at most 24 frames per animation. Select up to 12 MiB of media per import. Use simple SVG paths without scripts, linked images or external resources.
- Set one to 15 animation frames per second. During printing, decorative motion is capped at eight. Preparation, alarms and the screensaver can suspend motion. Live readings remain under the control of FluidU1.
- Edit the five main layouts directly. In **Artwork & motion → Panels**, select Details, FluidU1 Labs, Plugins, Dialogs, Keyboard, Assistant or Panels. Each view offers its own adjustments. Try switching the thumbnail and materials in Details, moving Close to the left in Labs, or changing the keyboard spacing. Check the preview after each adjustment. Alerts, recovery screens and system actions keep their protective layout. Some dialogs only inherit colours and corners.
- In **Artwork & motion → Type**, try **Seven segment** or **Dot matrix**. For a local TTF, OTF, WOFF or WOFF2 file, choose **Load font…**, select an alphabet, enter any extra letters and choose **Apply live type**. Use the four checkboxes to control which changing values and titles use that font. Missing letters fall back to the printer font. Static lettering remains a separate layer.
- Preview a light and a dark scenario and check the active tool and every status colour. Flat fills get automatic contrast adjustment. Photographs and animated backgrounds need visual review.

Choose **Export for review** to share a single project. Review the content first. The image pixels, visible lettering, layer names and project title will be public if you publish your design. Submit only artwork you can share. A project with artwork needs theme renderer 25 or later. Basic live type and secondary layouts need renderer 26. Compact cards, multiple typefaces, larger icons and advanced layout controls need renderer 27. The project includes the display name of your typeface and rasterised glyphs. Check that you can distribute those glyphs before sharing. The original font file stays on your computer. Older layouts retain their own compatibility requirements.

## Create a layout

1. Choose a layer. Drag it to move, use the lower right handle to resize, or enter coordinates. Pink guides follow nearby edges and centres. Hold Alt to disable snapping. Arrow keys move one pixel at a time. With one component selected, hold Shift and use the arrows to adjust width or height by one pixel. The top left corner stays in place. Groups and fixed Files and Settings viewports keep their size.
2. Use Shift card left or right to exchange the three upper cards. Dragging is freeform. Red warnings indicate a layout conflict.
3. Choose a preset or edit the panel surfaces. Use Switch side to move the navigation strip between edges in a standard layout. Drag individual navigation buttons and toolheads anywhere. In simulation, click T0–T3 to switch tools. Try a language and the Heating, Printing, Paused, Completed, Runout or Error scenarios. These are sample readings.
4. Save project keeps unfinished work. Export for review checks all five supported layouts and saves a JSON file for review. Send only the project JSON to the maintainers. A project cannot be installed directly on a printer.

## Try a design without losing your layout

1. Open **Compare** and choose **Pin current design**. The pin keeps all five screens in this tab until you replace it or close Studio. Download a project file to keep it permanently.
2. Open **Colours**. Try the eight palettes and switch between screens in the preview. Change the accent for the whole project or choose **This screen only** to keep the global background and accent. **Keep my text colours** preserves your lettering. The palettes replace surface fills and set them to solid.
3. Choose **Apply colours**. In **Compare**, drag the divider over the preview. You can compare with Graphite, the pinned design or the previous edit. **Restore pinned design** restores the whole project. Undo brings back your experiment.
4. Choose **Check** below the canvas. A warning lists layout problems across all five screens. Choose an issue to select its screen and control. **Restore missing controls** adds one missing layer. **Restore screen geometry** resets positions, sizes and corners on the selected screen, drops duplicates and keeps your colours and menu order. You can undo either action.

The size percentage below the canvas fits the design to your window. Press Ctrl+S or Command+S to download your work. **Draft saved** means the browser holds a copy on this computer. If the editor shows **Save manually**, use **Save project** before closing.

## Work with multiple layers

Shift-click layers or turn on **Select multiple** and tap the layers you want. Drag a selected component to move the group. In the Inspector, align edges or centres and distribute three or more layers evenly with Space X or Space Y. Use Escape to clear the group. Group selection is temporary. Saved positions persist.

**Switch side** affects the current page. **Navigation · all screens** moves the strip to the chosen side across the entire project. If a custom arrangement prevents the move, all screens keep their previous positions. Undo restores mixed layouts in one step. Use Ctrl+Z or Command+Z and add Shift to redo.

## What this preview covers

On Home you can arrange six Home groups, four toolheads and five navigation buttons on an idle printer. It uses their positions, panel dimensions, background, fills and corner radii. The original controller supplies the labels, button states and interactions. On Files, move the file list and its source selector, menu and five navigation buttons. Use Move toolbar down or up in the inspector. Switch side works independently on all five main pages. The printer decides whether FTP is available. Bulk actions, history and the queue retain their standard controls. The simulator is an approximation. Panel opacity blends the surface with the canvas and keeps controls visible. Dark accents are lightened automatically. Night mode and dialogs can adjust the colours. Custom live captions and the editor text size are preview aids. Use lettering for static artwork. Recovery, preparation and alerts keep their original controls. Installing a reviewed theme requires a compatible build of FluidU1.

## Project format 1

Use Graphite.json as a complete example. Use a UTF-8 JSON file up to 64 KiB for a layout or 3 MiB for a project with artwork. Include artwork through Studio. The name is limited to 48 characters.

The canvas is 480 × 320 logical pixels. X and Y start at the upper left. All 15 Home rectangles must fit without overlapping. Colours are #RRGGBB. Legacy layouts limit surface channels to 90. Artwork projects support both light and dark surfaces. Corner radius is at most 24 pixels and at most half the shorter side.

| Component | Minimum width × height |
| --- | --- |
| nozzle | 124 × 98 |
| temperature | 132 × 98 |
| filament | 136 × 98 |
| tool | 148 × 54 |
| feed | 252 × 54 |
| bed | 408 × 42 |
| head0–head3 | 97 × 58 |
| nav0–nav4 | 44 × 40 |

Files uses the same five navigation IDs plus files (fixed 424 × 271 with radius 0), sources (minimum 372 × 46) and fileMenu (minimum 44 × 40). Each page is validated separately.

Motion has 16 movable components and five navigation buttons. Graphite uses the minimum dimensions for each motion component. You can move the axis readings, step buttons, individual directions, homing controls, heading and step label. Each control keeps its own action and label. The editor cannot move the printer.

Settings uses a single scrolling panel (settings, 424 × 320 with radius 0) and five navigation buttons. Its rows follow the printer configuration. Switch side moves the panel and navigation together. The simulator uses example readings. Rearrange the 19 settings entries to suit your workflow.

Print has five movable groups and the navigation buttons. Graphite uses the minimum dimensions. Move the job title, 3D preview, progress, temperatures and action bar. Swap preview and progress exchanges their horizontal positions. The printer selects the actions according to its current state. Pause and Stop stay together and retain their original order. Recovery and error screens use the standard layout.

Each entry has id, x, y, w, h, fill, radius, size, ink, caption and opacity. Geometry uses integers. Size is 8–48, opacity is 0–100. Keep all page arrays, including any you do not edit. Keep each required control exactly once. Add decorative layers in Artwork & motion.

### Equal spacing
Drag a selection between two neighbours in a row or column. Pink marks and a pixel label show equal gaps when the selection is within four screen pixels of the midpoint. Hold Alt for free placement. A strictly horizontal or vertical drag preserves the other coordinate.

### Settings order
Select Settings in the screen list and select the Settings layer. Choose an entry in Settings order and use Move up, Move down, First or Last. The printer keeps the original actions and language. Moving one entry away from its group repeats the section heading. Factory reset stays last. Studio uses English sample labels for this list.

### Navigation on every screen
Choose Size and space buttons to set the width, height, gap and vertical position. The preview shows the current screen’s order. Apply copies that order to all five screens while preserving each side and colour. Undo reverts all five together. This tool is for a single vertical strip on either edge. Individual buttons can still be placed manually.

### Try your Motion layout

Choose Motion, Simulate and Ready. Select 0.1, 1 or 10 mm and tap the axis buttons to check that the readouts remain legible as the numbers change. XY resets the two horizontal counters. XYZ resets all three. The example uses a virtual range of 0 to 270 mm. It does not model the printer's homing sequence or send commands. Return to Design to reset the example. Preview positions and the selected increment are never saved in a theme.

### Put navigation above or below the tools

On Home, choose Top bar or Bottom bar under Reset Home layout. The preset moves and resizes all Home elements, keeping your colours. Undo restores the previous layout. Press Simulate to try the five navigation buttons. This choice applies to Home only and requires a renderer with compact tool cards (LAB19 or newer).

### Keep the four tools in a column

Choose Tools left or Tools right under Reset Home layout. Tap Simulate and select each tool to see its active colour. The narrow cards put the temperature below the tool number. Keep both dimensions at least 68 px when using this shape. These layouts require a LAB20 or newer renderer.

### Test print controls

Choose Print and the Printing scenario. Tap Pause and Resume to change the simulated state. Stop only shows a message in Studio. The gap between the buttons has no action. On an updated printer the active print controls follow the panel size and leave the same 16 px gap. Printer confirmations, error handling and recovery stay under FluidU1 control.

### Check text in Play mode

Printer heading changes the title on the Nozzle, Temperature and Filament cards from 75% to 100%. Play shows the relative scale. The values and touch targets keep their size. Reduced headings require renderer 22.

Editor px lets you stress-test a layout with larger or smaller labels. Play restores the default simulated text scale while preserving your editor settings. The printer selects fonts for its language. Check the final fit on the device.

### Recover a draft

After a change Studio keeps one local draft in browser storage when available. Reopen the same file in the same browser profile and choose Restore previous draft below Add component. Undo reverses the restore. The first change to a different draft in a session archives the previous one. Earlier drafts lists up to five entries, newest first. Choose one to open it and use Undo to return to your work. Further edits in the same session update the current draft. These copies stay in this browser profile and are never included in an export. If another tab changed the draft, automatic saving stops in the older tab. Save project downloads a separate copy. Use it before moving Studio, clearing browser data or switching devices.

### Match component dimensions

Shift-click components or use Select multiple. Select the reference component last. Match width, Match height and Match both keep each top-left corner in place. If the result overlaps another component or fails a layout rule, the layout stays unchanged. On the default Home page select Nozzle and then Temperature. Choose Match width to line up the two cards edge to edge. Undo restores the previous sizes.

### Try the Files layout

Choose Files and Simulate. Switch between Local and USB, scroll to the last file and tap it to see its full name. Tap the three dots to choose List or Grid. Tap outside the menu to dismiss it. Queue, history, export and delete only show simulated messages. The sample thumbnails and filenames are illustrative. No files are read from a printer or USB drive. In Design move the toolbar and try the same interactions again.

### Check Settings in three languages

Select Settings, choose a row and change its position. Switch between EN, PL and DE to check the list, group headings and row selector. Simulate lets you tap any row to see its label without running a command. Factory reset stays last. Preview translations are illustrative and do not change the exported layout or printer language.

### Inspect a Files popup

The menu follows the position and surface colour of the three-dot component. In Simulate, compare the Local and USB menus, then use Escape or tap the shaded area to close the menu. Switching the layout in Design lets you check the available space above and below the button.

### Copy a custom navigation strip

Select any navigation button in Design. Choose Copy navigation style to apply just the colours, opacity and corner radii of the five buttons. Copy layout and style also transfers individual positions and dimensions. Each page keeps its own side, so left and right strips mirror one another. Layout copying requires all five buttons on each page to fit inside the same 56 px edge strip on that page. If a change fails validation, the project remains unchanged. One Undo reverses the whole operation.

### Keep the tool order

Swap T0 and T3, then choose a vertical Home layout. The buttons now read T3, T1, T2, T0 from top to bottom. Switching back to a horizontal layout keeps that order from left to right. Each button keeps its own style and tool number.

### Try a layout without losing your place

Select one or more components and choose Simulate. Explore other screens or change the sample print state. Design returns to the original screen and selection. Editing tools stay locked during simulation. Save and Export still work, and trying controls leaves Undo and Redo untouched.

### Preview G-code details

In Files, choose Ready in Simulate and tap a sample file in the list or grid. The details screen inherits the navigation rail when all five buttons fit along one side. A split rail switches to standard navigation for this view. Close with × to restore the previous scroll position. Print and queue controls are illustrative. No commands are sent. During a simulated print, tapping a file only highlights it.

### Working across versions

[Follow the firmware update checklist](#update-when-fluidu1-changes) before switching copies.

### Stack filament controls

On Home choose Stack filament controls. Design shows the two separate controls for a hot nozzle. In Simulate choose Ready for the combined load and unload button or Heating to preview the split. Widths from 124 to 251 px require at least 96 px of height. At 252 px and above the controls return to a horizontal pair. A printer with older theme support will require an update for stacked layouts.

### Check contrast

Choose Check contrast under Colours to compare current text and icons with suggested lighter versions across all screens. The left sample shows your current colour. The right sample shows the proposed correction. Choose Lighten text and icons to apply all suggestions together, or Close to leave the design unchanged. One Undo reverses the entire correction. The 4.5 to 1 target applies to normal editable colours only. Check selected controls and printer-generated content separately.

### Files toolbar

In Design, select a single Files layer. Use **Move menu left** or **Move menu right** to exchange the menu and the source selector while keeping their widths. Combine this with **Move toolbar up/down** and **Switch side** for eight layouts. Use Undo to reverse one change.

In Play, choose **Show FTP tab** to check how the toolbar fits when a server is configured. The simulation shows the three touch regions and explains what FTP opens. It never connects to a server. The printer decides whether FTP is available. The preview switch is not part of your exported theme.

### Toolhead preview

In Play, select a toolhead on Home and switch to Print. The active temperature follows the selected tool across both screens. The sample spool colours and temperatures are simulated. They do not change the printer. Use horizontal or vertical tool layouts to compare the card geometry. The printer supplies its own fonts, filament information and sensor values.

### Print queue and history

Choose Files in Play with the Ready scenario. Open the three-dot menu and select History or Print queue. The simulated panels use the Files navigation placement, with standard navigation if the layout would cover the panel. Close the panel to return to the same scroll position. All jobs are examples. The queue preview cannot print.

### Set an exact gap

Select two or more layers with Shift-click or the multi-select option. Enter a whole number of pixels and use Gap X for a row or Gap Y for a column. Enter also applies the value. The leftmost or topmost item stays fixed. The other items keep their order and dimensions. A blank field means the gaps differ or the items overlap on that axis. Studio checks the resulting layout before applying it. Undo restores the whole group in one step.

### Check what changes on the printer

Open Printer layout report below Screen. Each row counts the standard components you moved or resized relative to Graphite, including navigation. The report lists any custom captions and text sizes that stay in Studio. Heading scale on the three Home cards is a separate printer setting. Select a row to continue editing that screen. Colour changes and Settings row order do not affect the geometry count.

### Preview Labs and Plugins

Choose Settings and Play with the Ready scenario. Tap FluidU1 Labs, then Plugins. Use × to go back one level. The sample lists inherit the Settings card colour and navigation position. They use light text when a custom ink is too dark. These previews show example features only. They do not install plugins or change printer settings.

### Prepare for GitHub

In Design, choose Prepare for GitHub. Set a short theme ID and a version such as 1.0.0. In your fork, create a file using Copy path and Copy project. If clipboard access is unavailable the text stays selected for manual copying. Download JSON saves the same content with the version as its filename. Studio never signs in or submits anything. Keep the same ID and increase the version when sharing an update.

### Rearrange FluidU1 Labs

Select the Settings panel in Design. Under Labs order, choose an entry and move it up, down, first or last. Choose Play and open FluidU1 Labs in Ready mode to preview all 28 entries. The printer skips unavailable features and keeps safe start in its reserved position. A custom order requires renderer 23.

### Arrange a whole menu

Select the Settings panel and choose Arrange Settings or Arrange FluidU1 Labs. Drag a tile to insert it at another position. With the keyboard, focus a tile and press Alt with an arrow key. Apply order saves the entire arrangement as one undo step. Cancel discards it. Default order restores the standard sequence after you apply it. Factory reset and safe start keep their reserved positions.

### Check printer support before sharing

The printer layout report shows which features require a newer theme renderer. The highest number is the minimum for the entire project. You can also see it when preparing a GitHub submission. These numbers refer to the theme renderer, separate from the firmware version. Standard theme layout means no additional layout requirement.

### Start from a complete design

Choose Start from a template in Workspace. Pulse stacks feed controls, Ember puts the four toolheads on the right and Iris moves Home navigation to the top. Each template also changes the four other screens to a right-hand menu and customizes the Settings and Labs lists. The small diagrams show positions. Open Play for sample data. Choose Undo immediately to recover the previous design. Save your project before making further changes. These templates need theme renderer 23.

### Move a Print row

In Design, open Print and select a panel. Row ↑ and Row ↓ exchange the selected row with its neighbour. Select the 3D preview or progress panel to swap their sides. Moving a row keeps sizes and spacing intact. Use Undo to reverse one change. Pause and Stop always travel together. Protected printer screens keep their standard layout.

### Simulate an active or completed print

On Print, choose Printing. Pause freezes the sample progress, Resume continues it and Stop only displays a simulation message. Completed shows a possible reprint layout. Use Show print queue to compare the layout with queued jobs. Real controls depend on file availability and printer state. The model, times, temperatures and layer numbers are illustrative. No commands are sent.

### Rearrange Motion controls

Choose Motion and use Swap XY and Z controls or Swap coordinates and step. Each group keeps its internal spacing and button functions. Separate overlapping groups first. Use Undo to restore the previous layout.

### Check colours before submitting

Open Printer layout report to compare against Graphite. Style changes include blended surfaces, corners, supported text colours and card heading scale. Adjusted text shows the colour used after readability correction. The physical screen may round colours further. Print action labels remain under printer control.

### Reading the contrast check

Pure white can inherit printer colours. Studio counts these entries separately because the printer may choose a different shade for a label or icon. Use a specific near-white such as #fefefe for an explicit normal colour where supported. Always inspect the final theme on the display before keeping it.

### Reuse one screen

Select a screen, click Import this screen and choose another valid project JSON. Layout only copies position and size by component, including navigation. Full screen also copies its styles, editor settings and menu order. Both keep your project name, background, accent and other screens. Undo reverses the import. Save your draft first if it still has layout conflicts.

### Preview remote files offline

In the Files simulation choose Show FTP tab, then tap FTP. Open Models, select a sample file and use the up arrow or close button. Check both navigation sides. This sample browser never connects to a server, starts a transfer or prints a file. The firmware owns the browser controls.

### Align to a fixed component

Select multiple layers with Shift. Select the reference layer last and check **Align to** in the inspector before choosing an edge or centre. For example, align a toolhead with the left edge of the nozzle card. The reference stays in place. The checkbox resets after an edit. Leave it unchecked to align to the outer bounds of the group. Space X and Space Y always distribute across the group. If alignment would overlap another control or leave the display, the layout and undo history stay unchanged.

### Smoked Glass

The desktop and offline web editor share a smoked glass workspace. Its beveled panels and lighting stay outside the 480 × 320 preview. They are never added to your project.

In Settings, choose Arrange Plugins to reorder seven entries. Unavailable entries are skipped on the printer. The optional recovery action remains at the end.

### Preview the Settings list

Choose Settings and select Simulate. The heading stays fixed as you scroll. Moving entries between groups can add headings and make the list longer. The preview reserves the printer's row heights and spacing. Icons are drawn independently for Studio and device fonts may differ. The final reset row keeps its own colours and never performs a reset in Studio.

### Preview an installation with fewer plugins

Choose Settings and Simulate. In the inspector use **Available in preview** to hide optional Labs entries or Snapphonic in Plugins. Open FluidU1 Labs on the simulated screen to see the result. Enable **Plugin recovery** to preview its fixed positions at the start of Labs and end of Plugins. All buttons in this simulation are local examples. The printer decides which entries are actually available.

**Reset preview options** restores the complete example list. These choices do not change your project, install software or connect to a printer.

## Test on your own printer

Select **USB / Deck** in FluidU1 Theme Studio to export `FluidU1.preview`. Keep your editable JSON project separately. The editor works offline.

### Over your local network

1. Sign in with a user account in **FluidU1 Deck → Appearance → FluidU1 Theme Studio** on the intended printer. Choose the exported file and select **Send preview**. Only send designs you trust. Uploading does not apply the design.
2. Within two minutes, open **Themes → Installed → Reload** on the idle printer. Compare the 12 characters shown with the receipt in FluidU1 Deck. If they differ, let the upload expire.
3. Tap **Deck** on the printer, then go Home. This starts a separate two-minute trial. Return to **Themes** and choose **Keep** to save locally or **Undo** to revert. An inactive trial expires automatically.
4. Only one upload can wait at a time. If the preview is already queued, wait for it to expire. Older firmware and installations without a signed-in account can use USB.

### From USB

Requires a firmware build with the **USB** button under **Themes → Installed**. Put the downloaded file at the top level of the selected USB drive, named exactly `FluidU1.preview`. If your browser adds a number, rename it and replace the old preview. Keep the JSON project for editing.

With the printer idle, open **Themes → Installed → USB** on the printer, then go Home. Only try your own designs. The preview lasts two minutes. On firmware with private local themes, return to **Themes** after viewing Home and tap **Keep** to save this design on this printer only. Remove the USB drive after confirmation. The active private design appears under **Installed** as **FluidU1.preview** with a 12-character ID. This is the same ID shown by FluidU1 Deck for the same file. Keep a backup. After switching to a gallery theme, select **Try** beside your private ID in **Installed**, open Home and choose **Keep** to restore it. Keeping another private design replaces this one. **Default** clears the private copy. Older firmware only offers a temporary preview. Use **Undo** to end it early. If you do not keep the preview, the printer returns to your saved theme or the default. No gallery submission or internet connection is required. Signed gallery downloads remain available via **Explore → Sync**.

## Design a compact home screen

Use **Compact · 98 px** on Nozzle, Temperature and Filament. In **Artwork & motion → UI**, place **Other** under one of the cards. Leave 37 px free below it. When space is occupied or the job card takes priority, Other stays on the bed row. Compact cards omit the secondary material detail.

Select **Category tiles** for five settings groups and a direct shortcut to FluidU1 Labs. Choose **Cards** for individual file rows and **Temperature grid** for six temperature tiles on the print page. These options work independently.

Use **UI** to style headings, values, badges, tool indicators and spools. In **Type**, assign separate groups to up to four faces. Choose **64 × 72** before applying an imported font for sharper large digits. Check the memory meter after each change.

Set the dock height to at least 58 px per button for localized captions. Leave room below icons. Use **View → Saver** for artwork behind the digital, analog or flip clock. **+ Saver logo** imports an image and gives it a five-pose entrance. In **Motion**, choose Spring logo, Orbit, Hop or Twinkle, or select a pose and edit movement, opacity, rotation and scale. The Particles menu offers snow, stars or both. Leave the centre clear for the clock and check your artwork at full size. Saver animation pauses during printing and when a print is paused. The printer keeps its own wake and sleep settings.

### Make it yours

- **Inside a card** sets the alignment, value size, title colour, spacing and footer separately for Nozzle, Temperature and Filament.
- **Other shortcut → Free position** lets you drag Other on the Home preview or type its exact bounds. A green outline marks a free area. A red outline means the printer will keep Other beside the bed temperature.
- **Category tiles** and **Temperature grid** have position lists. Change any position to swap two tiles. The controls keep their original functions. Try square or rounded corners and dark categories with colour or accent icons.
- **Type** can use different fonts for numbers, headings, buttons and remaining labels. Choose a small alphabet or add specific letters for your language. Unavailable characters use the printer’s own font. Check long translated captions and the maximum temperature before sharing.
- **Sliding marker** moves in both directions. The printer skips the bounce and the slide when busy. Custom clock artwork is still, so normal sleep and touch behaviour stay in place.

These options need renderer 27. Preview on an idle printer before submitting. Check narrow labels and the brightness of the clock against your artwork.
