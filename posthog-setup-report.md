<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the Skild TanStack Start application. Here is a summary of all changes made:

- **`vite.config.ts`** — Added a `/ingest` reverse proxy to route PostHog requests through the local dev server, improving reliability and avoiding CORS issues in development.
- **`src/routes/__root.tsx`** — Wrapped the entire app in `PostHogProvider` (from `@posthog/react`) with client-side error tracking and session capture enabled. Added a `PostHogUserIdentifier` component that calls `posthog.identify()` whenever a Clerk user is authenticated, linking Clerk user IDs, emails, and names to PostHog profiles.
- **`src/utils/posthog-server.ts`** *(new file)* — Singleton server-side PostHog client using `posthog-node`, ready for use in API routes.
- **`src/components/SkiilCard.tsx`** — Added `skill_install_command_copied` event (with skill metadata) when a user copies an install command, and `skill_card_opened` event when a user clicks the Open link on a skill card.
- **`src/routes/index.tsx`** — Added `browse_registry_clicked` and `publish_skill_clicked` events on the homepage CTA buttons.
- **`src/components/Navbar.tsx`** — Added `sign_in_link_clicked` event when an unauthenticated user clicks the Sign In link.
- **`.env.local`** — Populated `VITE_PUBLIC_POSTHOG_KEY` and `VITE_PUBLIC_POSTHOG_HOST` environment variables.

| Event | Description | File |
|---|---|---|
| `skill_install_command_copied` | User copies a skill's install command from a skill card | `src/components/SkiilCard.tsx` |
| `skill_card_opened` | User clicks the Open link on a skill card | `src/components/SkiilCard.tsx` |
| `browse_registry_clicked` | User clicks the Browse Registry CTA on the homepage | `src/routes/index.tsx` |
| `publish_skill_clicked` | User clicks the Publish Skill CTA on the homepage | `src/routes/index.tsx` |
| `sign_in_link_clicked` | Unauthenticated user clicks the Sign In link in the navbar | `src/components/Navbar.tsx` |
| `user_identified` | PostHog `identify()` called when Clerk user becomes available | `src/routes/__root.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard — Analytics basics**: https://us.posthog.com/project/389681/dashboard/1488163
- **Skill Install Command Copies** (trend): https://us.posthog.com/project/389681/insights/wdQ12Y5B
- **CTA Clicks: Browse Registry vs Publish Skill** (trend): https://us.posthog.com/project/389681/insights/x436BFxc
- **Sign-In Conversion Funnel** (funnel): https://us.posthog.com/project/389681/insights/84vofdUe
- **Top Skills by Install Command Copies** (bar chart by skill): https://us.posthog.com/project/389681/insights/7rxRPT91
- **Skill Card Opens** (area chart by category): https://us.posthog.com/project/389681/insights/weqWJ9hm

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-tanstack-start/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
