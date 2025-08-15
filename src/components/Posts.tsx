import PostCard from './postcard';
import { IS_ADMIN } from './constants';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function getPosts() {
  // ✅ Include author info so we can access name & image
  const posts = await prisma.post.findMany({
    include: { author: true }, // this gives us post.author.name & post.author.image
  });
  return posts;
}

export default async function Posts() {
  const posts = await getPosts();

  if (posts.length === 0) {
    return (
      <div>
        {IS_ADMIN && <p className='text-center font-mono'>No posts found, Create a new post.</p>}
        {!IS_ADMIN && <p className='text-center font-mono'>No posts Yet..</p>}
      </div>
    );
  }

  return (
    <div className="space-x-4 max-w-xl space-y-5 mx-auto">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          content={post.content}
          name={post.author?.name || null}  
          image={post.author?.image || null} 
          createdAt={post.createdAt}          
        />
      ))}
    </div>
  );
}
 
