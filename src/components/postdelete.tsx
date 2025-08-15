import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function deletePost(postId: number) {
  try {
    const deleted = await prisma.post.delete({
    where: { id: String(postId) },
    });

    console.log('✅ Post deleted:', deleted);
    return deleted;
  } catch (error) {
    if (error instanceof Error) {
      console.error('❌ Error deleting post:', error.message);
    } else {
      console.error('❌ An unknown error occurred while deleting the post');
    }
    return null;
  } finally {
    await prisma.$disconnect();
  }
}
