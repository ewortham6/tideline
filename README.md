# Tideline

The site at tideline.world. GitHub Pages builds it with Jekyll every time something changes on `main`. There is nothing to install.

## Add a new entry

1. **Photos.** Make a folder in `images/` named after the entry, for example `images/clipper-cove/`, and upload the photos there. Aim for about 2000 px wide, saved as .jpg.
2. **The post.** In `_posts/`, add a file named `YEAR-MONTH-DAY-name.md`, for example `2026-12-20-clipper-cove.md`. The `name` part must match the photo folder. Copy an existing post and change it.
3. **Commit.** The site updates in a minute or two.

## What goes at the top of a post

```yaml
---
layout: post
title: "Thanksgiving at Clipper Cove"
kind: sailing                  # fixing, making or sailing; this is what the filter pills use
gloss: "One line for the log index."
lede: "The grey sentence under the title."
meta:                          # extra words after the date under the lede (optional)
  - Two nights
lead: anchor.jpg               # the wide opening photo
lead_alt: "What the photo shows, for people who can't see it"
lead_caption: "Optional caption."
lead_position: "center 40%"    # optional: where the wide crop sits
lesson: "An italic line after the small wave (optional; the first posts don't use it)."
details:                       # the list at the end (optional)
  - label: Materials
    value: "Canvas, thread"
link:                          # one black button for a link that leaves the log (optional)
  label: Open the map
  url: /boat/
  note: tideline.world/boat
---
```

For a screenshot as the opening image, add `lead_screen: true` and `card_screen: true`. It then sits on a grey panel and isn't cropped.

## Photos in the text

Write the story as plain paragraphs. Put each of these on its own line, with a blank line above and below.

One photo, the same width as the text:

    {% include photo.html src="deck.jpg" alt="What it shows" caption="Optional caption." %}

Two photos side by side, full width:

    {% include pair.html a="one.jpg" a_alt="..." b="two.jpg" b_alt="..." caption="Optional caption." %}

A screenshot on a grey panel (add `narrow=true` for a tall, phone-shaped one):

    {% include photo.html src="screen.png" screen=true alt="..." caption="..." %}

## Where things are

- `index.html`: the log (home page)
- `about.html`: the About page
- `_layouts/`: the page frame and the entry template
- `_includes/tide.html`, `assets/tide.js`: the buoy and the live Alameda tide
- `assets/site.css`: all the styling
- `boat/`: the boat map. Jekyll leaves it alone.
