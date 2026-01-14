// app/posts/page.tsx
import sql from '@/lib/db';

export default async function PostsPage() {
  // Simple tagged template literal query
  const posts = await sql`SELECT * FROM "Test"."User"`;

  console.log(posts)

  return (
    <main>
      <h1>Recent Posts</h1>
      {posts.map((post) => (
        <div key={post.id}>{post.Name}</div>
      ))}
    </main>
  );
}