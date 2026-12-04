# AI notes

How Claude was used to build this project, what it got wrong, and what was decided or
done by a human.

## Setup

- **Tool:** Claude Code (CLI) working directly in this repository — reading files, writing
  code, running the type checker, the build, the API and a headless browser.
- **Standing instructions:** a personal `CLAUDE.md` with engineering rules that apply to
  every task. The ones that shaped this codebase most:
  - *Scan before creating* — reuse an existing component / utility / service, never duplicate.
  - *Frontend service layer* — every HTTP request lives in `services/`; components and hooks
    never call `axios` themselves.
  - *Backend layers* — field shape is validated in the route's validation chain, business
    rules (existence, availability, duplicates, transactions) live in services, models are
    SQL only. A rule that already exists on the request path is not added a second time.
  - *No inline static data* — copy lives in `client/src/content/`, rules and routes in
    `Global_var.ts`.
  - *Unverified claims* — nothing about an external platform ("free plan does X") is stated
    from memory; it is checked against the docs first.
  - *Verify before handing over* — the code must type-check and build, and the changed path
    must actually be exercised, not assumed to work.
- **Reference project:** the layering, file naming and conventions (`Global_var.ts`,
  static-class services, `I`-prefixed interfaces, `.env-example` with a legend, dated SQL
  migrations) were taken from an existing production project of mine and Claude was told to
  follow the same approach. The point of that structure is that a person can open the project
  without AI, find the right place in a minute and make a fix: every layer has one job, so it
  is always clear where to look. Generated code that only its generator can navigate is not
  worth much.

## Workflow

1. **Plan first.** Claude read the brief and the reference project, listed the pitfalls
   (overselling the last cabin, cold starts on free hosting, WebGL on weak phones, reduced
   motion, scroll-jacking) and split the work into backend and frontend blocks.
2. **Decisions stayed with me.** Before writing code Claude asked about the things that were
   mine to choose: backend language, the interactive centrepiece, imagery, the database.
3. **One block at a time**, each ending in a commit: backend API → client skeleton and design
   tokens → hero / journey / globe → station / tiers / FAQ → reservation flow → polish.
4. **Verification inside the loop.** After each block Claude ran `tsc`, the production build,
   and a headless Chrome script (desktop and 375 px, with and without reduced motion) and
   looked at the screenshots. The API was tested against a local PostgreSQL, including five
   concurrent requests for the last free cabin (exactly one succeeds, four get `409`).

## Key prompts

Translated from the original conversation.

1. **Kick-off** — *"Here is the spec. Take the structure and the architecture from my
   existing project and build everything with the same approach. Look for the pitfalls, split
   everything into backend and frontend task blocks, we do it in a monorepo. Afterwards give
   me test tasks for Claude in the browser and we will test."*
2. **Constraints on the choices Claude offered** — *"I have not written a backend in
   TypeScript, only frontend — pick the option that scores higher without lowering code
   quality or architecture"*; centrepiece: *"3D Earth + the station's orbit"*; imagery:
   *"no photos: 3D + CSS + SVG"*.
3. **Database** — *"Explain why a hosted database; maybe just a local one with migrations —
   I will create it and give you the access parameters."*
4. **Correction** — *"Do not glue the database password into a connection URL, do it
   properly, like in the reference project."* (see "Where Claude got it wrong", item 1)
5. **Autonomy** — *"Carry on with everything that is needed, to the end, without my
   approval."* — given once the architecture, the stack and the backend were settled; from
   there Claude verified its own work block by block (see Workflow, step 4).

## Where Claude got it wrong, and the fix

1. **`DATABASE_URL` with the password inside.** Claude's first backend config used a single
   connection string — common, but not how the reference project does it, and it forces
   URL-encoding of the password. Replaced with separate `DB_HOST / DB_PORT / DB_NAME /
   DB_USER / DB_PASSWORD / DB_SSL` (`backend/env.ts`, `backend/config.ts`).
2. **Hero taller than the viewport.** At 1440×900 the headline pushed the call to action below
   the fold — the opposite of "impress in three seconds". Caught on a screenshot; fixed with a
   smaller `clamp()` for the headline and viewport-relative padding.
3. **The return trajectory looped outside the orbit.** The journey diagram's de-orbit curve
   was mathematically continuous but visually wrong — the capsule appeared to fly away from
   Earth before coming back. The splashdown and de-orbit angles and the Bézier control points
   were recalculated (`journeyGeometry.ts`).
4. **The globe's atmosphere rendered as an opaque black disc**, and the day/night terminator
   was a wide brown band. The halo shader wrote alpha incorrectly and the blend range was too
   wide; fixed in `earthShaders.ts`. A GLSL template string was also broken by a back-tick
   inside a shader comment.
5. **Header button visible on phones.** `hidden` on the button lost to the button's own
   `inline-flex`. Wrapped it in a container that carries the breakpoint instead of fighting
   class order.
6. **Focus was lost on every step of the form.** The effect that moves focus to the new
   step's heading ran while the *previous* step was still animating out, so it focused a
   heading that was removed a moment later and focus fell to `<body>`. Found by logging
   `document.activeElement` in the browser test, not by reading the code. Fixed by moving the
   focus into a per-step component that mounts after the exit animation (`ReserveFlow.tsx`),
   plus focusing the first invalid field when validation rejects an attempt.
7. **The mobile menu was clipped to 80 px once the page was scrolled.** The menu
   (`position: fixed`) was rendered inside the header, and the scrolled header has
   `backdrop-filter` — which makes it the containing block for fixed descendants. Claude's
   own check opened the menu only at the top of the page, where the header is transparent,
   so it passed. A second pass with Claude in the browser, working from a written test plan,
   caught it. Fixed by rendering the menu as a sibling of the header (`Header.tsx`). The same
   pass found that the guests counter dropped keyboard focus when a button hit its limit
   (native `disabled`); it now uses `aria-disabled` (`QuantityStepper.tsx`).

A pattern worth noting: items 2–7 all passed the type checker and the build. They were found
only because the result was looked at (screenshots, focus logging), which is why visual
verification was part of every block rather than a final step.

## What was written or changed by hand

<!-- TODO (author): fill in before submitting — list the files / lines you edited yourself. -->

- The product and architecture decisions listed under "Key prompts".
- Creating the local PostgreSQL database and the `.env` files with real credentials (never
  shown to the repository).
- Deployment: accounts, environment variables and the production database.
