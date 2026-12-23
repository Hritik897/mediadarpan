export interface Article {
  id: string;
  slug: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  publishedAt: string;
  updatedAt: string;
  location: string;
  image: string;
  imageCaption?: string;
  imageCredit?: string;
  body: string[];
  isOpinion?: boolean;
  isFeatured?: boolean;
  views?: number;
  tags?: string[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string;
    ogImage?: string;
  };
}

export interface VisualStory {
  id: string;
  slug: string;
  title: string;
  image: string;
  photoCount: number;
  photographer: string;
  date: string;
  description: string;
}

export interface VideoItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  duration: string;
  publishedAt: string;
  description: string;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollData {
  id: string;
  image: string;
  question: string;
  options: PollOption[];
}

export interface CategoryBlockData {
  title: string;
  slug: string;
  lead: {
    slug: string;
    categorySlug: string;
    title: string;
    image: string;
  };
  links: {
    slug: string;
    categorySlug: string;
    title: string;
  }[];
}
