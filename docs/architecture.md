# Architecture

Static content, typed end to end and rendered ahead of time, with motion on top and never
in the way of it. The design is described, in Spanish, in
[04-propuestas.md](04-propuestas.md) and [05-personaje.md](05-personaje.md).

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

## Pictures that move

Nothing here uses WebGL. Machines and character are rendered in Blender from code in
`scripts/models` and shipped as WebP:

- `Model` is a picture; `ModelTurn`, mounted once per page, draws its turning frames over it.
- `ModelApart` steps through the exploded view with the scroll.
- `Portrait` draws Luis: head frames, blinks and the lid, on one canvas.
- `Walker` is a strip of sixteen steps moved by CSS.

Each of them leaves a plain picture without scripts and with reduced motion, and loads its
frames only when it is on screen.

## Navigation

`CurtainLink` is a `next/link` that prefetches as usual. If the pressed link has a machine, it
travels into the project page with a view transition. Otherwise a curtain rises with the
destination's name while Luis pushes his block, and leaves as soon as the route has rendered.
Same-page links, language switches, back, forward and reduced motion navigate at once.

After every navigation the focus moves to `main`. A newer deployment turns the next navigation
into a full load.

## Without scripts

`html[data-js]` gates everything only a script can show. Without it Home is a list of links with
their descriptions, sections do not wait to enter, and the journey still opens, because it is
made of `<details>`.
