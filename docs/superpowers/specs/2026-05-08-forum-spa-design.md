# Design Doc: Forum SPA (Sprint 2 Completion)

## Context
Completing Sprint 2 by fully implementing the Forum feature in the restricted area. Given the SSG constraints of GitHub Pages, the Forum will operate as a single-page application (SPA) within the `/area-do-usuario/forum.astro` page.

## Architecture
- **Host Page:** `/area-do-usuario/forum.astro` acts as the container. It loads the React island `<ForumApp client:only="react" />`.
- **Router:** `HashRouter` from `react-router-dom`. URL structure: `/area-do-usuario/forum#/`
- **Routing Map:**
  - `#/` -> `ForumList` (Threads list)
  - `#/new` -> `ForumCreate` (Form to create new thread)
  - `#/thread/:id` -> `ForumThread` (View thread messages + reply box)

## Data Layer (api.ts updates)
Need new endpoints wrapping Payload CMS:
- `fetchForumThread(id)`: Get thread details.
- `fetchForumMessages(threadId)`: Get messages for a thread.
- `createForumThread(title, category, initialMessage)`: Transaction-like (creates thread, then first message).
- `createForumMessage(threadId, body)`: Post a reply.

## Security & Auth
- Handled by `api.ts` attaching the `getStoredToken()` to all requests.
- Escaping is handled natively by React when rendering `{message.body}`.
