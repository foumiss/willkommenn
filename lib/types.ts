export type Post = {
  id?: number;
  slug: string;
  title: string;
  category: string;
  location: string;
  excerpt: string;
  content: string;
  image: string;
  featured?: boolean;
  published_at: string;
};
