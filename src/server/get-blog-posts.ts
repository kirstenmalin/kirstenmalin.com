import mysqlx from '@mysql/xdevapi';
import getBlogPostTags from '#server/get-blog-post-tags';
import type { PostArray, PostObject } from '#types/blog-posts.types';

const columns = ['post_id', 'date', 'slug', 'title', 'content'] as const;

export default async function getBlogPosts(): Promise<PostObject[]> {
  const config = {
    host: process.env.DB_HOST || '',
    password: process.env.DB_PASSWORD || '',
    port: 33060,
    schema: process.env.DB_NAME || '',
    user: process.env.DB_USER || '',
  };

  try {
    const session = await mysqlx.getSession(config);
    const database = session.getSchema(config.schema);
    const postsTable = database.getTable('posts');
    const data = await postsTable
      .select(...columns)
      .orderBy(['date DESC'])
      .execute();
    const postArrays = data.fetchAll() as PostArray[];
    const posts = Promise.all(postArrays.map(async (postArray) => {
      const postObj = postArray.reduce((acc, postColumn, index) => {
        acc[columns[index]] = postColumn;
        return acc;
      }, {} as PostObject);
      postObj.tags = await getBlogPostTags(postObj.post_id, database);
      return postObj;
    }));
    session.close();
    return posts;
  } catch (error) {
    console.error('Database error:', error);
    return [];
  }
}
