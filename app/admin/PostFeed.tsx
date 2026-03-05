export async function PostFeed() {
  const response = await fetch('http://localhost:3000/api/admin/dashboard/postfeed', {
    cache: 'no-store'
  })
  const posts = await response.json()

  return (
    <div>
      {posts.map((post: any) => (
        <div key={post.id}><h3>{post.title}</h3><p>{post.content}</p></div>
      ))}
    </div>
  )
}