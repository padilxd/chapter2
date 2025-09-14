export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  category: string; // 👈 tambah ini
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    slug: "getting-started-with-nextjs",
    date: "2024-03-15",
    excerpt: "Learn the basics of Next.js and start building your first app.",
    content: `
Next.js is a powerful React framework that makes it easy to build server-side rendered and statically generated web applications.
    `,
    category: "nextjs",
  },
  {
    id: 2,
    title: "CSS Tips and Tricks",
    slug: "css-tips-and-tricks",
    date: "2024-03-20",
    excerpt: "Improve your CSS skills with these handy tips and tricks.",
    content: `
CSS is gaining powers with recent web evolution...
    `,
    category: "css",
  },
  {
    id: 3,
    title: "JavaScript Tips and Tricks",
    slug: "javascript-tips-and-tricks",
    date: "2024-03-20",
    excerpt: "Level up your JavaScript skills with these handy tips and tricks.",
    content: `
JavaScript is a powerful language for the web...
    `,
    category: "javascript",
  },
  {
    id: 4,
    title: "HTML Tips and Tricks",
    slug: "html-tips-and-tricks",
    date: "2024-03-20",
    excerpt: "Boost your web development skills with these essential HTML tips and tricks.",
    content: `
HTML is the backbone of every website...
    `,
    category: "html",
  },
];
