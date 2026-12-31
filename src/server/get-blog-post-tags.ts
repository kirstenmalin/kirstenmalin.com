import { type Schema } from '@mysql/xdevapi';

export default async function getBlogPostTags(
  postId: number,
  database: Schema
): Promise<string[]> {
  const tagsTable = database.getTable('tags');
  const data = await tagsTable
    .select('tag')
    .where('post_id = :postId')
    .bind('postId', postId)
    .orderBy(['tag ASC'])
    .execute();
  const tags = data.fetchAll().flat() as string[];
  return tags;
}
