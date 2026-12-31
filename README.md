# FluidU1 Themes for Snapmaker U1

Design your own touchscreen layout offline. Move cards, resize controls and try the result with simulated printer states. No coding or printer connection is required.

## [Download FluidU1 Theme Studio 1.5.0 r71 and SDK](https://github.com/AlphaStudioDE/FluidU1-Theme-Studio/releases/latest)

**FluidU1 Theme Studio 2.0** targets FluidU1 1.5.0 with renderer 28. Start with Signal Focus or import a saved project. Preview privately via USB or FluidU1 Deck, then choose Keep or Undo on the printer. Save a copy of older projects before editing.

FluidU1 1.3.8 supports renderer 27. The original FluidU1 1.0.19 release supports renderer 26. Check the minimum in the SDK panel before exporting. Compact cards, multiple typefaces and larger icons require a printer build with renderer 27. The editor update leaves printer firmware unchanged.

## Recover the default look

**For firmware with USB Theme Recovery only.** Available in FluidU1 1.5.0. The original FluidU1 1.3.8 release does not support this file.

[Download the recovery kit](https://github.com/AlphaStudioDE/FluidU1-Themes/raw/refs/heads/main/Recovery/FluidU1-Recovery.zip) Â· [Instructions](https://github.com/AlphaStudioDE/FluidU1-Themes/tree/main/Recovery) Â· [Empty marker file](https://github.com/AlphaStudioDE/FluidU1-Themes/raw/refs/heads/main/Recovery/FluidU1.safe)

If a theme hides controls or makes them too small to tap, use the kit to restore the default appearance. **Theme creators**, please include the marker and instructions with every theme presentation and release. Keep them separate from the theme installation files.

## Make your first theme

1. Download this repository as a ZIP and extract it. Open **Studio/index.html** in a desktop browser. Keep the Studio folder together.
2. Choose **Open** and load **Studio/Marine.json** or **Studio/Graphite.json**.
3. Give your theme a name. Drag cards, adjust colours and check alignment on each page. On Home, choose Nozzle, Temperature or Filament to adjust **Printer heading**. Reduced headings require renderer 22.
4. Choose **Simulate** and check navigation, printing, pause and error states. Return to Design to make changes.
5. To reorder plugins, open **Settings** in Design, select the settings list and choose **Arrange Plugins**. Drag an entry or use Alt and the arrow keys. Select **Apply order**. This optional change requires renderer 24.
6. Keep a working copy with **Save project**. Choose **Prepare for GitHub** to create your submission.

[Studio manual](Studio/README.md) Â· [Optional JavaScript SDK](Studio/SDK.md)

## After a printer update

Compare the number under **About FluidU1** on your printer with **SDK** in the editor. Save your project as JSON, get the matching Creator Kit when available, and unpack it into a new folder. Refresh your MCP configuration too if you use it. [Follow the upgrade checklist](Studio/README.md#update-when-fluidu1-changes).

## Design with an AI assistant

Open **AI Â· MCP** in [Studio](Studio/index.html) and follow the [local connection guide](Studio/SDK.md). The assistant can inspect a layout in read-only mode. Turn on proposals to compare changes before you apply them. You can undo the whole proposal in one step.

Keep the local session folder and your working files outside your fork. Share only the exported design you have reviewed.

## Share your design

Submit one new file in a pull request. You can do this on GitHub without installing Git.

- Pick an identifier of up to 48 lowercase English letters, numbers, underscores or hyphens. Start with a letter or number. Avoid Windows device names.
- In your fork, choose **Add file â†’ Create new file**. Use **Copy path** in Studio and paste the result into the name field, for example `projects/midnight/1.0.0.review.json`. Replace midnight with your identifier.
- Use **Copy project** and paste the result as plain text. If automatic copying is unavailable, use Ctrl+C or Command+C on the selected text. Keep layouts within 64 KiB. Projects using **Artwork & motion** can be up to 3 MiB and require theme renderer 25 or later. Secondary layouts and live type need renderer 26 or later. Check your rights to share any rasterised glyphs and review the typeface name. For large files, upload your exported JSON to the matching project folder. Use only artwork and lettering you have permission to publish. Check the file and layer names before sharing. Commit and open a pull request against the community repository.
- For updates, add a new version such as `projects/midnight/1.0.1.review.json`. Keep older files intact.
- Put screenshots and notes in the pull request description. Leave scripts, archives, credentials and printer information out of your submission.

Submitted files are public. Maintainers review the layout, check it in the native renderer and decide whether to publish a signed theme. Merging a pull request does not update the printer catalog.

Only compatible firmware with the Themes gallery can install a published design. A project JSON is for editing and review. The printer keeps control of alerts, recovery and hardware actions. Expect some differences in translated text and preview graphics.
