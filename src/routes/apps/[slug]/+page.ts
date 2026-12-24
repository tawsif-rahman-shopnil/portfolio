import { error } from '@sveltejs/kit';
import { mainPosts, posts } from '$lib/data/app-posts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => mainPosts.map((p) => ({ slug: p.path.split('/')[2] }));

export const load: PageLoad = ({ params }) => {
	const post = mainPosts.find((p) => p === posts[params.slug as keyof typeof posts]);
	if (!post) error(404, 'App not found');
	return { post };
};
