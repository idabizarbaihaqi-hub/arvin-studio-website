# AGENTS

- The product is an Expo phone app under `expo/` (no web app, no backend): the owner asked for iPhone and Android, frontend only.
- All copy and sample content lives in `expo/lib/content.ts`; screens read from it, so content changes are one edit.
- Tabs are defined once in `expo/lib/tabs.ts`; both tab layouts map over it.
- Draw one-pixel lines with `hairline` from `@/lib/theme` in `style`, not `border-hairline` classes: those are not emitted in Quick view.
