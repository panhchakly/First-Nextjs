import { Suspense } from 'react'
import { PostFeed } from '../PostFeed'

export default function PostFeedPage() {
  return (
    <div>
      <h1>Posts Feed</h1>
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostFeed />
      </Suspense>
    </div>
  )
}