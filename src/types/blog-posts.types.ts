export type PostContent = {
  component: string;
  children?: PostContent | PostContent[];
  props: {
    [key: string]: string;
  }
} | string;

export type PostObject = {
  post_id: number;
  date: any;
  slug: string;
  title: string;
  content: string | PostContent[];
  tags: string[];
};

export type PostArray = [
  PostObject['post_id'],
  PostObject['date'],
  PostObject['slug'],
  PostObject['title'],
  PostObject['content']
];
