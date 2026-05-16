# Sprint 4: SEO & Image Optimization Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement SEO meta-tags for dynamic pages and optimize asset delivery using `astro:assets`.

**Architecture:** Use an `<SEO />` component in Astro templates. Replace standard `<img>` tags with Astro's `Image` component.

**Tech Stack:** Astro, `@astrojs/image`.

---

## Task 1: Create SEO Component

**Files:**

- Create: `/home/guifavretto/Projects/agafim/frontend/src/components/SEO.astro`
- Modify: `/home/guifavretto/Projects/agafim/frontend/src/pages/noticias/[slug].astro`
- Modify: `/home/guifavretto/Projects/agafim/frontend/src/pages/posts/[slug].astro`

- [ ] **Step 1: Create `<SEO />`**

```astro
---
interface Props {
  title: string;
  description: string;
  image?: string;
}
const { title, description, image } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />
{image && <meta property="og:image" content={image} />}
```

- [ ] **Step 2: Apply to Noticias and Posts**

```astro
---
import SEO from '../../components/SEO.astro';
// ... fetch data
---
<SEO title={noticia.title} description={noticia.summary} />
```

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/SEO.astro frontend/src/pages/noticias/[slug].astro frontend/src/pages/posts/[slug].astro
git commit -m "feat(seo): add dynamic meta tags"
```

---

### Task 2: Image Optimization

**Files:**

- Modify: `/home/guifavretto/Projects/agafim/frontend/src/components/Layout.astro`
- Modify: Any other files using `<img>` tags.

- [ ] **Step 1: Update Navbar and Layout Images**

Change `<img src="/assets/logo.png" />` to:

```astro
---
import { Image } from 'astro:assets';
import logo from '../public/assets/logo.png';
---
<Image src={logo} alt="Logo AGAFIM" />
```

- [ ] **Step 2: Commit**

```bash
git add frontend/src/components/Layout.astro
git commit -m "perf(image): optimize logo via astro:assets"
```
