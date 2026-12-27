export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  readTime: string;
  publishedAt: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "implant-cost-guide",
    title: "What determines the cost of dental implants?",
    excerpt:
      "A complete guide to the factors that shape the price of a dental implant, from the materials used to the number of appointments.",
    content: [
      "The cost of dental implants is one of the most common questions patients ask before starting treatment. It depends on several key factors, which we look at below.",
      "The material and brand of implant used is one of the biggest factors in the price. Higher-quality implants usually come with better guarantees and last considerably longer.",
      "The number of appointments and any additional procedures such as bone grafting also affect the final cost. The best way to get an accurate estimate is to come in for a free initial consultation.",
    ],
    category: "Dental implants",
    readTime: "4 min read",
    publishedAt: "May 5, 2025",
  },
  {
    slug: "orthodontics-age-limit",
    title: "Is there an age limit for orthodontics?",
    excerpt:
      "A look at the common belief that orthodontics is only for children and teenagers.",
    content: [
      "Contrary to popular belief, orthodontics has no upper age limit. Many adults in their twenties, thirties and even forties complete treatment successfully.",
      "The main difference in adult treatment is how fast the teeth move, which is usually a little slower than in teenagers, but the final result is little different in quality.",
      "Invisible options such as clear aligners are a popular choice for adults who are self-conscious about the look of metal braces.",
    ],
    category: "Orthodontics",
    readTime: "3 min read",
    publishedAt: "May 18, 2025",
  },
  {
    slug: "kids-first-dental-visit",
    title: "Your child's first dental visit: when to go and how to prepare",
    excerpt:
      "Tips for parents on the right time for a first dental visit and how to get your child ready for it.",
    content: [
      "Many parents are not sure exactly when to take their child to the dentist. The general advice is to schedule that first visit as soon as the first baby tooth comes through.",
      "Preparing your child beforehand plays a big role in easing their anxiety. Talking positively about the dentist and avoiding any suggestion of fear works very well.",
      "Choosing a clinic with a friendly atmosphere and a team trained to work with children makes for a much better first visit.",
    ],
    category: "Pediatric dentistry",
    readTime: "5 min read",
    publishedAt: "July 1, 2025",
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
