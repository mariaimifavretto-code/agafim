// API helper for Payload CMS integration
const PAYLOAD_URL = import.meta.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3001';

async function safeFetch(url: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch (error) {
    console.error(`Fetch error for ${url}:`, error);
    throw error;
  }
}

async function fetchJSON(url: string, init?: RequestInit): Promise<any> {
  const res = await safeFetch(url, init);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return await res.json();
}

export interface Noticia {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: any; // Rich text content
  author?: {
    id: string;
    email: string;
  };
  _status: string;
  createdAt: Date | string;
  publishedAt: Date | string;
  updatedAt: Date | string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: any; // Rich text content
  category?: 'jurídico' | 'parlamentar';
  author?: {
    id: string;
    email: string;
  };
  _status: string;
  createdAt: Date | string;
  publishedAt: Date | string;
  updatedAt: Date | string;
}

export interface DenunciaData {
  type: 'denuncia' | 'sugestao' | 'outro';
  description: string;
  email?: string;
}

export interface Denuncia {
  id: string;
  type: 'denuncia' | 'sugestao' | 'outro';
  description: string;
  email?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface ForumThread {
  id: string;
  title: string;
  category: string;
  status: string;
  createdAt: string;
}

export async function fetchNoticias(): Promise<Noticia[]> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/noticias?where[_status][equals]=published&sort=-createdAt&depth=2`);
    if (!response.ok) {
      throw new Error('Failed to fetch noticias');
    }
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching noticias:', error);
    return [];
  }
}

export async function fetchPosts(): Promise<Post[]> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts?where[_status][equals]=published&sort=-createdAt&depth=2`);
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function fetchNoticiaBySlug(slug: string): Promise<Post | null> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/noticia?where[slug][equals]=${slug}&where[_status][equals]=published&depth=2`);
    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }
    const data = await response.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.error('Error fetching news:', error);
    return null;
  }
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts?where[slug][equals]=${slug}&where[_status][equals]=published&depth=2`);
    if (!response.ok) {
      throw new Error('Failed to fetch post');
    }
    const data = await response.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export async function submitDenuncia(denunciaData: DenunciaData): Promise<boolean> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/denuncias`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: denunciaData }),
    });
    return response.ok;
  } catch (error) {
    console.error('Error submitting denuncia:', error);
    return false;
  }
}

export async function fetchDenuncias(): Promise<Denuncia[]> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/denuncias?sort=-createdAt`);
    if (!response.ok) {
      throw new Error('Failed to fetch denuncias');
    }
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching denuncias:', error);
    return [];
  }
}

export async function fetchForumThreads(): Promise<ForumThread[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/forum-threads?sort=-createdAt`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch {
    return [];
  }
}

// Auth helpers (for future implementation)
export interface LoginData {
  email: string;
  password: string;
}

export async function login(loginData: LoginData): Promise<{ jwt?: string; user?: any; error?: string }> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData),
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error?.message || 'Login failed' };
    }

    return { jwt: data.token, user: data.user };
  } catch (error) {
    console.error('Error logging in:', error);
    return { error: 'Network error' };
  }
}

export function getStoredToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('jwt');
  }
  return null;
}

export function setStoredToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jwt', token);
  }
}

export function clearStoredToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jwt');
  }
}

// Helper to convert plain HTML/text to Lexical JSON
function htmlToLexical(content: string): any {
  // Basic converter: treat as single paragraph. Enhance for full HTML later.
  if (!content || content.trim() === '') {
    return {
      root: {
        children: [],
        direction: 'ltr',
        format: '',
        indent: 0,
        type: 'root',
        version: 1,
      },
    };
  }
  return {
    root: {
      children: [
        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: content,
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'paragraph',
          version: 1,
        },
      ],
      direction: 'ltr',
      format: '',
      indent: 0,
      type: 'root',
      version: 1,
    },
  };
}

// Admin functions
export interface PayloadUser {
  id: string;
  email: string;
  roles: string[];
  // add other fields if necessary
}

export async function fetchMe(): Promise<{ user: PayloadUser } | null> {
  const token = getStoredToken();
  if (!token) return null;
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/users/me`, {
      headers: { Authorization: `JWT ${token}` },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export interface CreatePostData {
  title: string;
  summary: string;
  content: string;
  category: 'jurídico' | 'parlamentar';
}

export async function createPost(data: CreatePostData): Promise<Post | null> {
  const token = getStoredToken();
  try {
    const payloadData = {
      ...data,
      _status: 'draft',
      content: htmlToLexical(data.content),  // Convert to Lexical JSON
    };
    const response = await fetch(`${PAYLOAD_URL}/api/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(payloadData),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function updatePost(id: string, data: Partial<CreatePostData>): Promise<Post | null> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function deletePost(id: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `JWT ${token}` },
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function toggleStatus(id: string, status: 'draft' | 'published' | 'archived', collection: string = 'posts'): Promise<any | null> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/${collection}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchPostsAdmin(params: { limit?: number; page?: number; category?: string; status?: string } = {}): Promise<{ docs: Post[]; totalDocs: number; page: number }> {
  const token = getStoredToken();
  const q = new URLSearchParams({
    limit: (params.limit || 10).toString(),
    page: (params.page || 1).toString(),
    depth: '2',
    ...(params.category && { 'where[category][equals]': params.category }),
    ...(params.status && { 'where[_status][equals]': params.status }),
  }).toString();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts?${q}`, {
      headers: { Authorization: `JWT ${token}` },
    });
    return await response.json();
  } catch {
    return { docs: [], totalDocs: 0, page: 1 };
  }
}

export async function fetchPostsByCategory(category: 'jurídico' | 'parlamentar'): Promise<Post[]> {
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/posts?where[status][equals]=published&where[category][equals]=${category}&sort=-createdAt&limit=20&depth=2`);
    const data = await response.json();
    return data.docs || [];
  } catch {
    return [];
  }
}

// Admin News
export async function fetchNewsAdmin(params: { limit?: number; page?: number; status?: string } = {}): Promise<{ docs: Noticia[]; totalDocs: number; page: number }> {
  const token = getStoredToken();
  const q = new URLSearchParams({
    limit: (params.limit || 10).toString(),
    page: (params.page || 1).toString(),
    depth: '2',
    ...(params.status && { 'where[_status][equals]': params.status }),
  }).toString();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/noticias?${q}`, {
      headers: { Authorization: `JWT ${token}` },
    });
    return await response.json();
  } catch {
    return { docs: [], totalDocs: 0, page: 1 };
  }
}

export interface CreateNewsData {
  title: string;
  summary: string;
  content: string;
}

export async function createNews(data: CreateNewsData): Promise<Noticia | null> {
  const token = getStoredToken();
  try {
    const payloadData = {
      ...data,
      _status: 'draft',
      content: htmlToLexical(data.content),
    };
    const response = await fetch(`${PAYLOAD_URL}/api/noticias`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(payloadData),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function updateNews(id: string, data: Partial<CreateNewsData>): Promise<Noticia | null> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/noticias/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function deleteNews(id: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/noticias/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `JWT ${token}` },
    });
    return response.ok;
  } catch {
    return false;
  }
}

// Admin Events
export interface Evento {
  id: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  description?: string;
  createdAt?: string;
}

export async function fetchEventsAdmin(params: { limit?: number; page?: number } = {}): Promise<{ docs: Evento[]; totalDocs: number; page: number }> {
  const token = getStoredToken();
  const q = new URLSearchParams({
    limit: (params.limit || 10).toString(),
    page: (params.page || 1).toString(),
    sort: '-date',
  }).toString();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/events?${q}`, {
      headers: { Authorization: `JWT ${token}` },
    });
    return await response.json();
  } catch {
    return { docs: [], totalDocs: 0, page: 1 };
  }
}

export async function createEvent(data: Partial<Evento>): Promise<Evento | null> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function updateEvent(id: string, data: Partial<Evento>): Promise<Evento | null> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/events/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `JWT ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function deleteEvent(id: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const response = await fetch(`${PAYLOAD_URL}/api/events/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `JWT ${token}` },
    });
    return response.ok;
  } catch {
    return false;
  }
}

export interface LegalCase {
  id: string;
  municipality: string;
  caseType: string;
  status: string;
  description: string;
}

export async function fetchLegalCases(): Promise<LegalCase[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/legal-cases?sort=-createdAt`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch {
    return [];
  }
}

export interface ForumMessage {
  id: string;
  thread: string | ForumThread;
  author: any; // User object
  body: any; // RichText or string depending on setup
  createdAt: string;
}

export async function fetchForumThread(id: string): Promise<ForumThread | null> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/forum-threads/${id}`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data || null;
  } catch {
    return null;
  }
}

export async function fetchForumMessages(threadId: string): Promise<ForumMessage[]> {
  const token = getStoredToken();
  try {
    const q = `where[thread][equals]=${encodeURIComponent(threadId)}&sort=createdAt`;
    const data = await fetchJSON(`${PAYLOAD_URL}/api/forum-messages?${q}`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch {
    return [];
  }
}

export async function createForumThread(title: string, category: string): Promise<ForumThread | null> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/forum-threads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify({ title, category, status: 'aberto' }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function createForumMessage(threadId: string, bodyText: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/forum-messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify({
        thread: threadId,
        // Send string, backend expects rich text, so we assume a simple structure or text block
        // Assuming the backend has a rich text hook or accepts string format for 'body'
        body: htmlToLexical(bodyText)
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface Payment {
  id: string;
  month: string;
  amount: number;
  receipt?: { url: string };
}

export interface Accounting {
  id: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
  date: string;
  description: string;
}

export async function uploadMedia(file: File): Promise<{ id: string } | null> {
  const token = getStoredToken();
  const formData = new FormData();
  formData.append('file', file);
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/media`, {
      method: 'POST',
      headers: { Authorization: `JWT ${token}` },
      body: formData,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

export async function fetchMyPayments(): Promise<Payment[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/payments?sort=-month`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function fetchAccounting(): Promise<Accounting[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/accounting?sort=-date`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function createAccounting(data: any): Promise<boolean> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/accounting`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch { return false; }
}

export async function fetchPendingFiliations(): Promise<any[]> {
  const token = getStoredToken();
  try {
    const data = await fetchJSON(`${PAYLOAD_URL}/api/filiation-requests?where[status][equals]=pending`, {
      headers: { Authorization: `JWT ${token}` }
    });
    return data.docs || [];
  } catch { return []; }
}

export async function approveFiliation(id: string): Promise<boolean> {
  const token = getStoredToken();
  try {
    const res = await safeFetch(`${PAYLOAD_URL}/api/filiation-requests/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}` },
      body: JSON.stringify({ status: 'approved' }),
    });
    return res.ok;
  } catch { return false; }
}

