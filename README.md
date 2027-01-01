# Arcline 0.1 · Tablet drawing prototype

[Open Arcline on GitHub Pages](https://its-yeamin.github.io/arcline/). On Android, open in Chrome and tap **?**. Wait for **Ready offline**. Use **Add to Home screen → Install** in the Chrome menu. Close and reopen with airplane mode on to check offline startup.

## Tablet workspace

- **Upper left** — Home opens the library. The three-line menu contains project commands, drawing assists, export and **Hide interface**. Press **U** or use the lower-left menu button to restore the controls.
- **Upper right** — Draw, Erase and Select switch variants on a second tap. Tap Mirror to toggle symmetry or hold it for the axes. The picture button opens a board or starts an image import. The stacked icon opens Stage. The cube in its header toggles rendering.
- **Left edge** — Drag up or down on the brush tip, width or opacity to adjust it. Tap for detailed settings. The arrow opens a preset drawer on tablets. Tap **+** to save and tap a preset to recall it. Use Brush studio → Presets for named saves and removal. Undo and redo sit below the rail.
- **Bottom** — Use the curved sheet icon to draw a profile and the plane icon for guide options. The remaining buttons change with your tool. Drag the hand button to reposition it. Tap for continuous finger drawing or hold it while drawing with a second finger.

## Project library

Arcline opens on **All projects**. Tap a thumbnail to open a drawing. The house in the top left of the editor saves your view and returns to the library. Existing drawings remain on this device. The first launch builds missing thumbnails from your saved views. Earlier drawings have no edit date until saved again.

- Hold its thumbnail or use **•••** on a project to rename, duplicate, move, export or delete it. Project names are unique across the library. Deletion requires confirmation and is permanent.
- Choose **New folder** and move projects into it, or open a folder before creating or importing a project. Folders are one level deep. Deleting a folder keeps all its drawings in All projects.
- Search by name in the current view, sort by name or last modification, or choose **Recent** for the last twelve projects. Backups cover one sketch each. Folder membership is local.

## Lighten strokes

Open **••• → Lighten** on a project card, or tap the drawing name → **Lighten**. To start with specific groups, check their rows in **Stage → Groups** and tap **Lighten**. With no checks, Stage starts with the active group. The project menu starts with all visible groups. Hidden, empty and excluded solo groups are unavailable.

1. Choose groups and adjust **Simplification**. Start at 35%. Zero keeps every point. Strength controls error tolerance, so the percentage of points saved depends on your strokes.
2. Check point and triangle counts for those groups. Orbit or zoom, then hold **Compare** to see the original from the same view. Release for the simplified preview. Stronger settings can flatten curves or change shading and pressure detail.
3. **Save copy** opens a separate project in the same folder and keeps the original ink. **Apply** updates this project as one undoable edit. **Cancel** discards the preview.

A WebAssembly pass preserves endpoints and exact XYZ centerline bounds, tests deviation relative to stroke radius, and checks width, opacity and pressure color before dropping samples. Taper strokes keep every sample because their profile depends on the sample index. Triangle counts describe the eight-sided ink geometry before additional rendering passes. Imported models and guides stay unchanged. Counts do not predict frame rate or backup size.

## Fullscreen and camera lock

- Tap the four-corner button in the library or below the XYZ compass in the editor. Tap again to leave fullscreen. The browser controls system bars and may use Back to leave fullscreen. While editing, one same-page history step keeps the drawing open on an accidental browser Back. Another Back can leave Arcline. Touching the canvas re-arms this step. Use the house to return to the library.
- Frame your drawing, then tap the open padlock under XYZ. A dark padlock holds the camera steady. Orbit, zoom, pan, lens gestures, pivot picking, view snapping, reset and projection changes are blocked. S Pen drawing and optional Finger draw still work. Tap again to unlock. Opening a project starts unlocked.
- You can also tap the lock with another finger while drawing a guide with the pen or Finger draw. Lock before lifting the tip to prevent automatic orbit after tracing a curved profile. Unlock and orbit to see that sheet from the side. New planes cover 125% of the viewport in each dimension at creation. Curved guides extend in both depth directions from your profile, each side spanning 80% of the longer viewport dimension at target depth. Existing sheets retain their original sizes.

## Camera and saved views

Tap **Camera** below the compass. Choose **Orbit**, **Pan**, **Zoom** or **Lens** and drag on the canvas with the S Pen, a finger or a mouse. Drag up to approach or widen the lens and down to retreat or narrow it. Close Camera with × to resume drawing.

- With Finger draw off, drag one finger to orbit. Double-tap to snap to the nearest standard orthographic view. Slide two fingers to pan or pinch to zoom around their midpoint. Double-tap with three fingers to switch projection, or slide three vertically to adjust the lens. The panel provides buttons for devices that intercept these gestures.
- Hold one finger on a stroke or the visible grid to pin the orbit center. In Camera you can also tap **Pick pivot**, then tap with your pen. **Unpin** releases it. **Pivot** toggles the marker. In Orbit, a hold over empty space releases a pin or resets an unpinned view.
- Choose one of six standard angles or **Fit ink** to frame the selection or all visible ink. Fit clears the pivot. **Thirds** and **Details** display composition and camera readouts. Image exports omit the overlays.
- Enter **10–500 mm** or choose a preset to return to perspective. An explicit lens uses a 36 mm horizontal sensor. Older projects and Reset view use a 36° vertical field of view until you choose a lens. The displayed equivalent changes with screen shape.
- Open **Saved views → Save view** to insert a shot after the active one. Each project holds up to 64. Each view records the camera, projection, lens and pivot. Thumbnails reflect the current drawing. Tap one to recall it. Move the camera and tap **Update** to replace that shot.
- Use checkboxes or long-press a thumbnail for batch selection. Use ↑ and ↓ to reorder. Select one to rename it. Deletion requires confirmation and is permanent. Drawing undo leaves saved views intact.
- Use the arrows to step, drag the timeline to scrub or tap **Play**. Choose ½×, 1× or 2× and Once, Loop or Swing. Projection switches halfway between unlike shots. Playback is an in-app preview. Export the project to back up the sequence.

## Import a model and trace its surface

1. Open **Stage → Resources → + Model** or choose **Import model** from the guide menu. Pick a local OBJ or GLB. The initial preview centers the model at the orbit target and fits its longest side to the view. If the file opens edge-on, orbit with one finger.
2. Drag the pad to **Move**, **Rotate** or **Scale**. Select **All** under Scale to preserve proportions. To set physical scale, choose meters, centimeters or millimeters under Scale from file. This recenters at the world origin and resets transforms. **Reset and fit view** restores the starting fit. Use **Cancel** to discard placement.
3. Tap **Done**. Draw with the S Pen while **Tracing model** is visible. The closest face of the active model receives each sample. Gaps and abrupt depth changes split the line. Orbit to reach the other side. Tap **×** to return to the previous drawing guide.
4. Tap the model name in Resources to rename it. **Trace** switches the drawing target, **View** keeps a reference visible, **Hide** conceals it, and **Place** edits its transform. Opacity is independent of ink. At zero opacity the active mesh still accepts strokes. One image or model can be traced at once.
5. Traced ink stays fixed in world space when the model moves or is removed. Export project includes all models, even hidden ones. Export image can include visible models and images. OBJ and GLB export include only the drawn strokes.

**Import limits.** Each sketch can hold four models with 120,000 triangles combined. Input files and the complete project backup each have a 32 MiB limit. Static OBJ polygon faces and self-contained GLB 2.0 triangles, strips and fans are supported. Arcline bakes node placement and vertex or base colors into the trace mesh. It does not import OBJ material libraries, textures, animation, skinning, sparse accessors, instancing or compressed geometry. Bake and simplify complex models before importing. The importer runs locally with no external asset requests.

## Export a 3D model

Open a sketch and tap its name → **Export 3D model**. Check the visible group, stroke and triangle totals. Stage visibility controls what exports. Use **Solo** for one group. Selection and camera cropping have no effect. Stroke geometry uses the world coordinates from the drawing with Y up. Export runs offline on the device.

| Format | Best use | Color and material handling |
| --- | --- | --- |
| **GLB** | Single-file transfer to a 3D viewer or editor | glTF 2.0 with a node per group, indexed triangles, normals, linear RGBA vertex colors, brush opacity and per-sample pressure alpha. Shadeless uses unlit materials, Shaded uses rough nonmetallic materials and Glow uses emission. |
| **OBJ + MTL** | Editors that support Wavefront materials | Extract the ZIP first. Keep model.obj and model.mtl together and open model.obj. The material library supplies diffuse color, opacity, shading and emission. Pressure opacity is averaged per stroke. MTL support varies by viewer. |
| **OBJ · Vertex colors** | Applications supporting RGB on OBJ vertex lines | Standalone .obj with RGB values and normals. Material and transparency data require the ZIP or GLB option. |

**Stroke detail** sets the number of sides around each brush profile. Original uses the editor’s 8 sides. Light uses 6 to reduce output size. Smooth uses 16 for closer views. The export keeps pressure width, taper and profile shape and caps the ends. Higher detail increases memory use, especially for large sketches.

Only visible ink is included. Hidden groups, zero-opacity strokes, guides, reference images, floor shadows, grain, patterns and glow halos are excluded. Cutout is a screen masking effect. The default omits the masks and leaves the underlying mesh intact. Enable **Include Cutout strokes** to export their solid geometry for manual subtraction in a 3D editor. Lighting and transparency can differ by viewer. Use **Export project** to retain editable strokes and **Export image** for the rendered appearance.

## Export a still image

1. Orbit, pan and zoom to frame the drawing. Tap the top-left menu and choose **Export image**. The preview uses the camera and projection from the moment you opened the dialog.
2. Keep **Current view** for the full frame. Other ratios crop around the center without stretching the image. Choose a long edge up to 4096 pixels, or enter a custom size from 64 to 4096. The dialog shows the final width and height.
3. Choose **PNG → Transparent** for a cutout with a real alpha channel. The checkerboard is preview-only. Transparent mode omits floor shadows, glow halos, fog, blur, grain and pixelation. **Scene background** uses the project backdrop and enabled effects. **Solid color** starts at white. JPEG uses an opaque background.
4. Enable **Include visible images and models** only if you want reference planes or meshes in the result. Floating boards, hidden groups, guides, grid, selection highlights and controls are omitted. Solo visibility applies.
5. Tap **Download PNG** or **Download JPEG**. Check Downloads on your tablet. The app renders locally in tiles, including offline. If memory is limited, try 2048 px. Use **Export project** separately to keep an editable backup.

## Image references

Open **Stage → Resources → + Image** or use **Import image** from the bottom guide menu. Choose a local PNG, JPEG or WebP (up to 32 MiB). Each sketch holds two images, including hidden images and the board. The app fits a copy to 2048 pixels on its longest edge and stores it in the sketch. Your original stays unchanged.

1. **Place in 3D** — the plane starts facing the camera at the orbit target. Use Move, Rotate or Scale on the pad and drag one finger on the canvas to orbit. Choose Scale → All to preserve aspect ratio. Face current view resets placement. Set opacity, then tap Done. Cancel leaves the project unchanged.
2. **Trace** — draw inside the blue border. Leaving and re-entering the image splits the stroke. Image opacity is independent of brush opacity, and even a fully faded image accepts strokes. One image can be drawable at a time. Tap × beside Tracing image to return to the previous guide.
3. **Manage** — tap Tracing image or open Stage → Resources. Trace activates a plane, View keeps it visible without tracing and Hide conceals it. Place repositions it. Tap its name to rename or the trash icon to remove. Finished ink stays in world space when a reference changes.
4. **Floating board** — choose Pin to board during placement or Board in Resources. Drag the move handle, resize at the lower right, pan or pinch inside the frame, and double-tap to reset the zoom. Use the pipette and tap an image pixel to set ink color. Lock disables board adjustments. Place in 3D converts it to a camera-facing plane. One board is shown at a time. Its frame position, lock and zoom are temporary.

References are stored locally. **Exported backups include the image pixels and filenames, even for hidden references.** Remove private references from a copy before sharing. The combined backup limit remains 32 MiB.

## Liquify

1. Tap **Select** and sweep through strokes, or use **Stage → Select ink** for a group. Tap **Liquify** in the bottom bar. Only the selected strokes can change. Preview uses the actual stroke colors.
2. Choose a mode on the left or drag its grip vertically. **Push** moves points with your drag. **Pinch** pulls them toward the brush center. **Comb** smooths uneven strokes on repeated passes while keeping the endpoints fixed.
3. **Size** controls the outer diameter in screen pixels. **Range** sets the full-strength inner circle. Influence fades smoothly between the two circles. **Strength** controls how much a pass changes the drawing.
4. Drag with your pen or mouse. With Finger draw off, orbit with one finger. Pan and zoom with two. The brush stays the same size on screen. Each pass preserves the depth of each point relative to the current camera. Orbit between passes to edit in another direction. Selected strokes at different depths can move together under the same brush.
5. The left arrows undo and redo individual passes. **Undo all** restores the starting selection. Hold **Compare** to inspect the original, then release to resume the preview. Switch to **Transform** to use the 3D pad within the session and tap **Liquify** to continue shaping.
6. **Apply** saves the whole session as one undoable edit and returns to Pen. **×** or Escape discards the session and returns to selection. Apply before closing the app. Preview edits are temporary.

The WebAssembly brush edits stroke samples directly. Sparse segments can gain interpolated samples for local edits, including pressure width and opacity. Liquify does not deform image planes or guides.

## Erase and Vacuum

Tap **Erase** or press **E** to enter Partial mode. Repeat to switch between Partial and Vacuum, or use the two buttons in the eraser panel. The Size slider adjusts the ring diameter from 2 to 160 screen pixels. It remembers your setting on this device independently of brush width.

- **Partial** cuts the stroke centerline wherever the ring passes. A cut through the middle leaves two independently selectable strokes. Grazing a thick brush edge alone leaves it intact. Zoom in for finer cuts.
- **Vacuum** removes each whole stroke you touch, including its length beyond the ring. Sweep through several strokes, then use Undo once to restore the entire pass.
- A drawing guide shields strokes behind its surface. Close the guide with **×** to reach deeper ink. Hidden groups are protected. Other ink alone does not shield deeper strokes, so orbit or isolate a group before editing overlapping strokes.
- Use the pen, mouse or Finger draw. With Finger draw off, your fingers navigate while the pen erases. A cancelled gesture leaves the drawing intact.

## Drawing assists

Open **Assist** under the view compass. The button displays the active axes when mirroring.

- **Stabilization** smooths incoming pen or finger positions. Start near 35% and try a stroke in the scratch area. Higher values trail farther behind the tip. Tap the percentage shortcut to toggle the last strength, or drag it up or down. This preference stays on this device.
- **Shape correction** can also be toggled by tapping the active Pen again. Draw a rough line, circular arc or loop and lift to fit it. Complex paths remain freehand. Pause for about half a second at a line’s end to move that endpoint, or at an arc’s end to change curvature while keeping both endpoints. Hold still before moving to draw a circle from its center. Turn correction on before entering Guide or Bend to assist those profiles. Shapes are fitted in screen space, then projected onto the drawing surface. Portions outside the guide are clipped.
- **Mirror symmetry** reflects new ink across the chosen world planes through the origin. X flips left/right in the front view, Y flips up/down and Z flips depth. Try X and Y together for four-way symmetry. Z has no visible effect on a flat XY sketch at zero depth. Toggle the master button or Shift+X to keep your axis choices. Closing a sketch turns off correction and mirroring.
- To mirror existing strokes, enable Mirror, select ink and tap the mirror icon next to Duplicate (Alt+Shift+D). Copies are independent, keep their brush and group, and undo together. Mirror affects ink, not guide creation or later edits. Backups preserve the finished geometry.

## Stage

Open the stack icon near Undo and Redo. Older sketches open in Group 1. Groups organize 3D strokes, so changing row order keeps their depth and position.

- **Draw** into the active row. Tap **+** to add above it. Double-tap a name or use Rename. Drag the handle on the left to reorder or use ↑ and ↓.
- **Visibility** — tap the eye to hide or show. Hidden ink is excluded from selection, erasing, sampling, Loft and thumbnails. Show a hidden active group before drawing. Hold the eye or use Solo to isolate. Tap another name to switch solo, then End solo to restore prior visibility.
- **Batch edits** — check rows or hold a name and tap more names. Duplicate creates copies at the top in the same 3D positions. Merge combines checked groups into one visible top group. Delete asks for confirmation. Without checks, actions target the active row. Undo and Redo include group edits.
- **Move strokes** — sweep in Select mode or use Select ink on one or more groups. Tap the arrow beside the destination eye. A hidden destination conceals transferred ink. Close Stage to use the transform pad.
- **Resources** manages models and images and lists saved guides and lets you save the current one. **Environment** controls lighting, effects and the backdrop.
- Sketches store up to 512 groups. Project backups include membership, row order, active group, visibility and solo. Use an updated Arcline installation to preserve groups when editing backups.

## Environment and rendering

Open **Stage → Environment**. Changes belong to this drawing and travel with project backups. Drawing undo leaves them intact. **Reset all** restores the environment defaults and removes the backdrop after confirmation.

- **World** toggles the floor grid and XYZ axes independently. Choose Studio, Color or Import photo. A photo fills the view and stays fixed when orbiting. Cutout strokes reveal it. Photos are embedded at up to 2048 pixels on their longest edge. The 32 MiB backup limit still applies.
- Choose a swatch, type a six-digit hex value or tap **Pick** and touch a canvas pixel. **Fog** fades distant ink toward the world color, even with a photo behind it. Increase Density for thicker haze.
- **Lighting** works best with the Shaded brush material. Drag the sphere sideways for heading and vertically for altitude, or use the sliders. **Align to camera** takes the current viewing angle once. Adjust tint and sun intensity, then try **Toon** for bands of color. Shadeless strokes ignore the sun.
- **Ground shadows** project Shaded ink onto the floor even when the grid is hidden. Raise the sun above the horizon to cast shadows. These are projected silhouettes. Strokes do not cast shadows onto one another.
- **Effects** controls the halo spread of Glow brushes, depth of field, film grain and pixelation. Pin a stroke in Camera to focus there. Without a pin, focus follows the orbit target. Try ƒ/1.4 for stronger blur or ƒ/11 to keep more of the drawing sharp. Depth blur is a screen-space approximation, so edges and transparent overlaps may show artifacts.
- Turn **Rendering** off for a simpler flat preview without lighting, shadows, fog or effects. This keeps the background and remembers the settings. Re-enable it before exporting a rendered still. Grid and axes are editor overlays. OBJ and GLB export geometry without scene effects.

## Try it

1. Open Cloud Racer and drag one finger to orbit, then use two fingers to zoom and pan. The sample is editable. New sketch starts on a view-facing sheet. Use the top-left house to reopen the library.
2. With Finger draw off, vary S Pen pressure on the sheet. Adjust width from the left numeric button. The nib toggles pressure. A mouse draws at fixed force. A finger rotates without drawing.
3. Choose Guide. Draw a long S from near the top to near the bottom. Lift. Orbit to see the translucent curved ribbon. Draw several marks across the new sheet. Close it with ×. Rotate to verify the marks remain in space. Without a guide, ink lands on the camera-facing plane through the orbit target.
4. Use the bottom surface menu for a sphere or new plane. Each replaces the current sheet. Undo restores the previous one. Use Partial for cuts or Vacuum for whole strokes. Try Undo and Redo.
5. Turn Finger draw on to use your finger as a pen. Two fingers still pan and zoom. Turn it off to orbit. Tap the axes to snap to a cardinal orthographic view or the frame button on the right to reset.
6. Confirm Saved locally, reload the same URL and verify the drawing. Try real palm contact before and during pen strokes. Record model, browser version, pressure changes, unwanted marks, and whether Android interrupts multiple touches. There is no hardware-specific S Pen SDK integration.

## Installation and offline test

Plain HTTP over Wi-Fi is for live testing. For installation and offline launch serve the contents of dist from a trusted HTTPS static host with correct application/wasm MIME type. All assets use relative paths. Open it online in Chrome, then choose Add to Home screen and Install if offered. After the first online load, close, disconnect and reopen. Alternatively, with Android platform tools and an authorized USB debugging connection run adb reverse tcp:4174 tcp:4174 and visit http://localhost:4174/ on the tablet while npm start is running on the PC. Remove the mapping with adb reverse --remove tcp:4174 when finished.

## Color wheel and sampling

- Tap the color swatch or open **Brush studio → Color**. Move around the hue ring and drag in the square for saturation (left to right) and brightness (bottom to top). A six-digit hex entry and native color dialog are also available. Hold the color swatch for a third of a second and drag to adjust saturation and brightness while keeping the hue.
- **Ink color** takes the pigment under the tip from a visible stroke in the active group, including intermediate pressure colors. **Canvas pixel** takes the rendered color, including effects, images and the background. Both preserve your brush settings. Drag to inspect the magnifier and release to use the sample. Tap Pen to cancel.
- Use the pipette on the reference board to inspect pixels in the original image, including while zoomed. The pipette on the left rail copies an entire active-group brush. Its magnifier shows the profile, width, opacity, pressure mode and material.
- To recolor existing strokes, select them and open **Restyle → Color wheel**. This changes their firm color and preserves recorded pressure variation.

### Pressure color

Choose **Brush → Pen pressure → Color** to vary only pigment. **Size + opacity + color** varies all three. Tap **Pressure colors**, then edit **Light** and **Firm** separately. Light defaults to white. Increase Response to reach the firm color with less force. Try red and blue on a Shadeless round brush and press progressively harder. A mouse or finger uses the firm color.

Color pressure is stored per point. Project backups, image exports, GLB and RGB vertex OBJ retain the variation. OBJ with MTL uses one firm color per stroke. Presets store both colors and the pressure mode.

## Brush studio

Tap the brush at the top of the left rail. The live preview uses a simulated pressure ramp. Choose a color with the swatch or a six-digit hex value. The width and opacity buttons also open this panel. Draw beside it or close it with ×.

- **Brush** offers Round, flattened Marker, angled Chisel, thin Ribbon, Taper and grainy Pencil. Width is 1–100 screen pixels at drawing time. The resulting stroke has real depth and scales with the scene. Opacity ranges from 0 to 100%. The nib on the rail switches pressure off or restores its last mode. Choose Size, Opacity, Both, Color or Size + opacity + color, then increase Response for a stronger mark at light pressure. Fingers and mice use fixed values.
- **Material** offers flat Shadeless ink, Shaded ink with adjustable sunlight and floor shadows, Glow with a soft halo and Cutout to reveal the background through ink behind the stroke. Shadeless and Shaded support Dots, Lines, Cross, Terrazzo and Stipple. Pattern intensity, angle and contrast are adjustable. Transparent overlaps use batched WebGL blending, so complex intersections may show ordering artifacts.
- **Presets** saves up to 64 named brushes per sketch, including material and pen settings. Tap a preset to recall it. Removing one does not alter existing marks. Presets and brush settings travel with exported projects. They are separate from drawing undo history.
- Tap the pipette at the bottom of the rail, then touch a stroke with the pen to sample its brush. A legacy stroke uses its stored color and an estimated round width. Tap the pipette again to cancel.

## Advanced guides

Tap **Guide** in the top toolbar. Continue drawing freehand to create a curved sheet, or choose **Bend**, **Loft** or **Shapes** at the bottom. While previewing, orbit with one finger with Finger draw off. Done commits the preview in one undoable edit. Cancel returns to the previous sheet. Ink already drawn stays fixed in world space.

- **Bend** requires an active surface. Face it, trace an open arc starting from the orange edge and lift. The arc's deviation from a straight line controls the depth across the sheet. Toggle the direction to bend down instead of across. Negative depth reverses the curvature. Orbit to inspect it. Apply and repeat for compound bends.
- **Loft** connects 2–32 strokes. Tap each with the pen or sweep through them in order. Remove last rail corrects a mistake. Tension controls smoothing. Parallel straight strokes still produce a flat sheet. The original drawing stays editable. The loft is a snapshot, so later rail edits do not change it.
- **Shapes** offers a cube, pyramid, sphere and open tube at world origin. Use Segments to change subdivisions or sides. For a cone-like form, increase the pyramid's sides. Use the Move, Rotate and Scale pad before committing. If the origin is offscreen, reset the view with the frame button.

- **Fade or save.** Drag the bottom × left to fade the guide or right to strengthen it (0–95%). At zero the guide still catches ink. Slide × up at least 40 pixels and release to save the sheet and free the active slot. A tap closes it. Undo restores the previous state. These gestures apply to guides only. Exit image or mesh tracing first.
- **Edit the active guide.** With Select active, hold the S Pen still on the sheet for half a second. Alternatively tap the bottom plane icon → **Edit guide**. Use the opacity slider and the Move, Rotate or Scale gizmo or pad. The green outline helps locate transparent guides. Orbit with a finger. **Done** commits the changes as one undo step. **Cancel** discards them. Existing strokes stay in place.
- **Manage saved surfaces.** Choose **Save guide** from the guide menu or open **Stage → Resources**. Each sketch holds up to 12 saved guides. Tap **Use** to replace the active sheet with a working copy. Hold **Use** or tap **Edit** to change the saved version independently. Rename, duplicate, reorder with the arrows or remove with the trash button. **Add guide → Saved guides** also provides quick access. Project backups include active and saved guides with their transforms, names and opacity.

## Restyle selected strokes

1. Tap **Select** and sweep through strokes with the pen. Tap Select again to subtract, or use **All** for all visible groups. Tap **Restyle** in the bottom bar.
2. Before editing, expand by **Color**, **Brush** (profile), **Material** or **Group**. Each adds visible strokes matching any selected value across the drawing, including ink behind a guide. Hold the eye to check the selection in green.
3. Pick a swatch, enter a hex color, set width or opacity, or change the brush profile and material. Mixed values stay different until you edit that property. A saved preset applies its visual settings together. Your active drawing brush stays unchanged.
4. Width uses the original brush's nominal pixel setting. Doubling it doubles the radius along the entire stroke, preserving pressure variation and existing transforms. For older drawings without brush metadata, Arcline estimates the starting width when Restyle opens. Opacity multiplies the recorded pressure flow.
5. Drag on the canvas to orbit. Hold **Compare** for the original colors and shapes. Use the panel arrows to undo or redo a change, including a complete slider drag. **Cancel** restores the original selection and drawing. **Apply** saves the whole session as one drawing edit. Tap **Clear** to remove the green highlight and see the result.

## On-object 3D gizmo

Select ink, then choose **Move**, **Rotate** or **Scale** on the lower-right panel. The gizmo sits at the center of the selection bounds. It also works while placing an image, model or primitive and in Liquify’s Transform mode. Close Stage to reveal the handles.

| Mode | Red X, green Y and blue Z | Center handle |
| --- | --- | --- |
| Move | Drag an arrow along its projected world axis. | Drag the ball to move parallel to the screen. Snap holds the dominant direction. |
| Rotate | Follow a ring around the pivot. Solid arcs face you and dashed arcs run behind. Snap rounds to 15° steps. | Drag the ball to spin freely. |
| Scale | Drag a square outward to stretch one world axis or inward to compress it. | Drag right or up to scale uniformly, including ink thickness. |

Orbit on empty canvas to change your angle. An arrow or scale grip pointing into the camera disappears when it becomes too short to use. Orbit to reveal it or choose that axis on the pad. When two arrows overlap, a minus sign marks the handle moved to the opposite side. On an edge-on ring, drag along its solid line.

Release to commit a transform. Escape or an interrupted pointer cancels the current drag. Toggle **Gizmo** off when the handles cover ink you want to select. The pad remains available. Handles stay out of exports and thumbnails.

## Select and transform strokes

1. Choose **Select** and sweep the pen across strokes to add them. Tap Select again to subtract. Green shows the selection. Close a guide before selecting behind it, or use **All** for the whole drawing. Finger navigation stays active unless Finger draw is on.
2. Choose **Move**, **Rotate** or **Scale** on the lower-right pad. Drag inside the dotted area with a finger, pen or mouse. Release to commit one undoable change. The camera and guide stay fixed.
3. **View** moves across the screen or spins around the viewing direction. **X**, **Y** and **Z** are world axes. Drag right or up for positive changes, left or down for negative ones. **Free** rotates around a screen-relative axis. **Snap** constrains View movement to horizontal or vertical and quantizes rotation in 15° steps.
4. Rotation and scaling use the center of the selected strokes’ combined bounds. Scale **All** changes the stroke radii as well as coordinates. Single-axis scaling stretches the centerlines while preserving brush width.
5. **Duplicate** selects copies in place. Move them away to see the originals. The trash button deletes selected ink. Undo restores it. **Clear** deselects. Switch to Pen to resume drawing.

Keyboard shortcuts include W or V for selection polarity, Ctrl+A for all visible strokes in selection mode, Shift+D for duplicate, Delete for removal and Escape to cancel a gizmo or pad drag or clear selection. Selection highlights and handles are temporary. Saved projects, exports and thumbnails use the actual colors and geometry.

## Back up and reopen a project

Tap the project name at the upper left and choose **Export project**. Check Downloads for the **.arcline.json** file and copy it to another device or backup location. Export each drawing separately. On a new device, choose **Import project** from the same menu and select the file. The app validates it before adding a new editable project. Repeated names get a numbered suffix. Neither action requires an internet connection.

The version 1 JSON file includes the name, stroke colors, world positions and radii, current guide, images, imported meshes, camera, environment and saved views. Undo history and tool preferences stay out of the file. Limits are 32 MiB, 300,000 stroke samples and 100,000 guide points. The file is unencrypted. Changes made after export require a new backup.

Sketches stay in IndexedDB for the specific origin and browser profile. A new hostname, protocol or port opens a different library. Clearing site data or eviction can lose work. There is no automatic cloud sync or multi-tab conflict detection. Avoid editing the same sketch in multiple tabs.

## Development

Use Node 24. npm ci installs dependencies. npm run pages builds and stages the static site in docs/ for Pages. Commit the regenerated docs/ when publishing changes. npm run build compiles src/tubes.ts with AssemblyScript to WebAssembly and bundles the ES modules and Three.js locally. npm start serves dist at http://127.0.0.1:4174/. Run npm test in a second terminal with Google Chrome installed. Tests use an isolated Playwright session, including simulated pen and touch, and write screenshot files. Close old tabs when testing a new service worker.

src/app.js handles input, guides, UI and IndexedDB. src/scene.js handles projection, raycasts, mesh batching and WebGL2 rendering on demand. The WebAssembly kernel parallel-transports tube frames and emits position rings. Indexing, picking and browser event handling remain JavaScript. Erasing projects visible strokes once per sweep and rebuilds changed previews at frame intervals. Large projects have not been profiled. The current build is a prototype, with independent artwork and no vendor assets. No license has been chosen for the original code yet.
