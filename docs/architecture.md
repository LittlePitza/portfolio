# Architecture

Static content, typed end to end and rendered ahead of time, with motion on top and never
in the way of it. The design is described, in Spanish, in
[04-propuestas.md](04-propuestas.md) and [06-marca.md](06-marca.md).

## Request path

1. `src/proxy.ts` redirects a request without a language to `/en` or `/es`, from the
   `locale` cookie or the `Accept-Language` header.
2. `src/app/[locale]/layout.tsx` is the root layout: fonts, metadata, the one-line head
   script that sets `html[data-js]`, `Curtain`, `TabTitle` and `UpdateWatcher`.
3. `src/app/[locale]/(site)/layout.tsx` adds `SiteShell`: the floating bar and the last line.
4. Pages are server components. They resolve one language and hand plain strings to client
   components. `generateStaticParams` renders every route at build time.
5. `[...rest]/page.tsx` draws the 404 inside the language's layout. It answers 200 with
   `noindex`, in exchange for keeping fonts, language and scripts.

## Content

`src/content` holds the projects, the profile and the stories as `Localized<T>`, so a missing
translation is a compile error. `src/i18n/dictionaries` holds interface text; `es.ts` is typed
as `typeof en`. `src/components/machine/machines.ts` describes each machine and names its parts.

## Drawings that move

Everything drawn is inline SVG, rendered on the server and moved by CSS:

- `drawings.tsx` holds the six machines. Each layer is a `Part`, which knows how near it is, where
  it goes when the machine comes apart and its number in the legend.
- `Machine` shows one. It makes its one gesture when nothing above it carries `data-off`.
  `MachineLook`, mounted once per page, lets the layers follow the pointer, and `MachineApart`
  takes them out with the scroll.

Luis is the exception: frames traced in ink, packed in sheets (`src/assets/luis`, with `clips.json`).

- `Figure` is his still drawing with an empty canvas over it; it is all there is without scripts or
  with reduced motion.
- `Actor` plays the clips on that canvas: a loop at rest, one clip over it, and a shake of his hair
  and clothes when the pointer or the page goes fast. On the bust it also paints the eyes, so that he
  can look at things. It loads a sheet when he is on screen, the small one on small screens.
- `reach` says where his palms are at each moment, and `PushedName` moves the letters by it.
- `Block` cuts the first letter of a pushed name out of a straight block; `BLOCK` turns it off.

Without scripts or with reduced motion each drawing is simply in its final place.

## Navigation

`CurtainLink` is a `next/link` that prefetches as usual. If the pressed link has a machine, it
travels into the project page with a view transition. Otherwise a curtain rises with the
destination's name on a block that Luis walks along, and leaves as soon as the route has rendered.
Same-page links, language switches, back, forward and reduced motion navigate at once.

After every navigation the focus moves to `main`. A newer deployment turns the next navigation
into a full load.

## Without scripts

`html[data-js]` gates everything only a script can show. Without it Home is a list of links with
their descriptions, sections do not wait to enter, and the journey still opens, because it is
made of `<details>`.
