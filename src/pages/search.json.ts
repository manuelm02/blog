import type { APIRoute } from 'astro';
import { formatDate, getPostCategory, getPublishedPosts, postUrl } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const items = posts.map((post) => ({
    slug: post.id,
    url: postUrl(post.id),
    title: post.data.title,
    description: post.data.description,
    category: getPostCategory(post),
    tags: post.data.tags,
    date: formatDate(post.data.pubDate),
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
