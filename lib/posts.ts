export interface Post {
  id: string;
  title: string;
  content?: string;
}

export async function getPosts(): Promise<Post[]> {
  // TODO: replace with real data fetching (API, database, etc.)
  return [
    { id: '1', title: 'First post', content: 'This is the first post' },
    { id: '2', title: 'Second post', content: 'This is the second post' },
  ];
}

export async function getPost(slug: string): Promise<Post> {
  // In a real app you'd lookup by slug or id
  const posts = await getPosts();
  const match = posts.find((p) => p.id === slug || p.title === slug);
  if (!match) {
    throw new Error(`Post not found: ${slug}`);
  }
  return match;
}
