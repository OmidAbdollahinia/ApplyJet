# Step 20 — Nano Banana Workflow and Style Lock

> Category: image-generation reference

## Decision

Do not paste one giant “premium style” block before every image prompt. Nano Banana gives earlier details more influence, so each image prompt begins with its concrete subject and relationship. Style, camera, lighting, and constraints follow in that order.

Every image-generation file in this folder is standalone. Step 20 is optional workflow guidance, not a required prompt prefix. A user can copy the single `Copy-paste prompt` block from any numbered generation file into a fresh Nano Banana Pro conversation without attaching a reference image.

Use generated raster artwork sparingly. A generated asset is approved only when it looks better than the existing product UI or SVG fallback at desktop and mobile sizes.

## Why the earlier prompts failed

- They began with vague quality adjectives instead of a visible subject.
- They asked for too many abstract concepts in one scene.
- They mixed illustration, architecture, interface, and product photography.
- Long negative lists competed with the intended composition.
- They attempted to establish family consistency through text alone.
- They did not provide composition sketches or assign each reference image a specific role.
- They tried to reach the final result in one generation instead of controlled edits.

## Optional reference-assisted refinement

References can improve family consistency after a standalone result is already close. They are not required. When using references, prepare:

1. **UI palette reference:** a clean screenshot of `/en/design-system` showing only approved colors and typography. Use it for color relationships only.
2. **Composition sketch:** a simple black-and-white rectangle showing the focal-object position, text-safe space, horizon, and major shape relationships. Use it for layout only.
3. **Product-language reference:** one polished Apply Jet product screenshot. Use it for restraint, information density, and brand tone—not as literal interface content inside the image.
4. **Approved style anchor:** an approved Apply Jet image used only to tighten materials, lighting, camera height, shadow softness, and color grading.

Do not attach unrelated inspiration images. Two to four references with explicit jobs are more controllable than a large mood-board dump.

## Reference instruction template

Place this before the generation prompt when references are attached:

```text
Use reference image 1 only for Apply Jet’s navy, cobalt, off-white, mint, and amber color relationships. Use reference image 2 only for the placement, scale, and negative-space layout. Use reference image 3 only for the restrained product-design tone. Do not copy text, logos, interface components, or exact shapes from any reference.
```

## Prompt structure

Every first-generation prompt follows this order:

```text
1. Subject and exact object count.
2. Action or physical relationship.
3. Studio setting.
4. Composition and safe-space position.
5. Medium, camera, lens, angle, and focus.
6. Lighting and color grade.
7. Materials and important details.
8. Four or fewer constraints.
9. Supported aspect ratio and 4K output.
```

## Generation procedure

1. Generate one image, not a contact sheet.
2. Judge subject clarity and composition before surface detail.
3. If the direction is wrong, simplify and regenerate.
4. If the direction is right but execution is imperfect, edit the current image conversationally.
5. Change only one or two variables per edit.
6. State what must remain exactly unchanged before stating the change.
7. Optionally use the accepted image—not merely its text prompt—as a reference for tightening family consistency.

## Universal edit template

```text
Keep the subject design, object count, camera position, lens perspective, lighting direction, material colors, contact shadows, and overall composition exactly unchanged.

Change only these items:
1. [one precise change]
2. [optional second precise change]

Match the existing perspective and lighting. Do not add new objects or alter the approved color grade.
```

## Quality gate

Reject an image when any answer is “no”:

- Is the subject understandable without reading the prompt?
- Is there one focal subject rather than a pile of floating objects?
- Does it remain legible at approximately 320px wide?
- Does the composition provide the specified text-safe area?
- Are materials physically coherent?
- Do shadows connect objects to the scene?
- Does it avoid generic SaaS glass-card imagery?
- Does it match the approved family anchor?
- Is the asset more valuable than the CSS/SVG fallback?

## Export rule

Generate at 4K using the exact supported aspect ratio stated in each prompt. Keep the original output and edit history. Convert only the approved final to WebP during step 28.
