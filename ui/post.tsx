import { Post as PostType } from '@/lib/posts';

export function Post({ post }: { post: PostType }) {
  return <li>{post.title}</li>;
}
