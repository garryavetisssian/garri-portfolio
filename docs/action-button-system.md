# Action buttons — Sunset City

The portfolio shell has four action roles. Product screenshots and embedded product interfaces retain their original design language.

| Variant | Purpose | Surface | Text contrast |
| --- | --- | --- | ---: |
| Primary | Main completion action, such as sending a message or downloading a CV | Saturated pink, coral and orange gradient | 5.8:1 or higher against the darkest sampled end of the gradient |
| Secondary | Lower priority route or copy action | Opaque deep indigo with a violet outline | 12.6:1 |
| Accent | Special external/source action | Deep magenta with pale text | 7.9:1, 6.4:1 on hover |
| Text | Contextual navigation | Transparent with a persistent underline | Inherits the site's readable text token; use `onImage` for white text on the hero scene |

`ActionButton` renders a native button. `ActionLink` renders a native link. Both share `ActionButton.module.css`, so their role, shape and interaction response remain consistent. Use `trailing={null}` if the label already includes a directional arrow.

## States

- **Default:** stable border, shape and readable label. All filled variants have a fixed foreground/background pairing independent of theme.
- **Hover:** slight lift, brighter surface or color shift, and a small arrow movement. No text contrast inversion.
- **Pressed:** surface moves toward its shadow. `aria-pressed="true"` adds a visible selected treatment where a toggle uses the component.
- **Keyboard focus:** a three-pixel ring offset from the control, including when placed on imagery.
- **Disabled:** native `disabled` attribute, no click response, opaque high-contrast muted surface. Links are never styled as disabled buttons.
- **Loading:** `loading` disables the native button, sets `aria-busy`, and replaces the trailing glyph with a spinner while preserving the label.
- **Reduced motion:** hover/pressed travel stops; all states remain distinguishable through color, outline or border.

The button component is used for portfolio navigation and actions in the hero, work archive, contact form, 404 page, and source links. CV download is a native disclosure trigger that uses the same primary surface; its print view remains unchanged.
The header's icon-only theme switch echoes the secondary shape and interaction response while keeping its compact utility size. Tabs, lightbox controls, and embedded product prototypes retain their specialized control semantics.
