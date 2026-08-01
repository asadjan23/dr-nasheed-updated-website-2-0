import { Link } from "react-router-dom";
import SectionReveal from "@/components/SectionReveal";
import { ArrowRight, Clock, User } from "lucide-react";
import blogHeartDisease from "@/assets/blog-heart-disease.jpg";
import blogBloodPressure from "@/assets/blog-blood-pressure.jpg";
import blogAngioplasty from "@/assets/blog-angioplasty-bypass.jpg";

const blogs = [
  {
    slug: "early-signs-of-heart-disease",
    title: "Early Signs of Heart Disease You Should Never Ignore",
    excerpt: "Learn the warning signs that could save your life. From chest discomfort to unexplained fatigue, understand when to seek medical attention.",
    image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?w=800&h=500&fit=crop",
    readTime: "10 min read",
    date: "March 15, 2026",
  },
  {
    slug: "high-blood-pressure-guide",
    title: "Complete Guide to Managing High Blood Pressure",
    excerpt: "Everything you need to know about hypertension — causes, symptoms, lifestyle changes, and when medication is necessary.",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800&h=500&fit=crop",
    readTime: "12 min read",
    date: "March 8, 2026",
  },
  {
    slug: "angioplasty-vs-bypass",
    title: "Angioplasty vs Bypass Surgery: Which Is Right for You?",
    excerpt: "A comprehensive comparison of two major heart procedures to help you understand the benefits, risks, and recovery of each.",
    image: "https://images.pexels.com/photos/4173212/pexels-photo-4173212.jpeg?w=800&h=500&fit=crop",
    readTime: "11 min read",
    date: "February 28, 2026",
  },
  {
    slug: "cholesterol-myths-facts",
    title: "Cholesterol Myths & Facts: What You Really Need to Know",
    excerpt: "Separating fact from fiction about cholesterol. Understand good vs bad cholesterol and how it affects your heart health.",
    image: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=800&h=500&fit=crop",
    readTime: "9 min read",
    date: "March 10, 2026",
  },
  {
    slug: "arrhythmia-guide",
    title: "Understanding Arrhythmia: Irregular Heartbeat Explained",
    excerpt: "Learn about different types of heart arrhythmias, their symptoms, and treatment options. Is your heartbeat normal?",
    image: "https://images.pexels.com/photos/3808013/pexels-photo-3808013.jpeg?w=800&h=500&fit=crop",
    readTime: "10 min read",
    date: "March 5, 2026",
  },
  {
    slug: "heart-attack-prevention",
    title: "10 Proven Strategies to Prevent Heart Attack",
    excerpt: "Practical and evidence-based methods to significantly reduce your risk of experiencing a heart attack in the future.",
    image: "https://images.pexels.com/photos/3962177/pexels-photo-3962177.jpeg?w=800&h=500&fit=crop",
    readTime: "11 min read",
    date: "March 1, 2026",
  },
  {
    slug: "stress-heart-health",
    title: "How Stress Affects Your Heart: The Hidden Connection",
    excerpt: "Discover the link between chronic stress and heart disease. Learn stress management techniques for cardiac health.",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800&h=500&fit=crop",
    readTime: "9 min read",
    date: "February 25, 2026",
  },
  {
    slug: "women-heart-disease",
    title: "Heart Disease in Women: Why Symptoms Are Different",
    excerpt: "Women experience different heart disease symptoms than men. Learn how to recognize warning signs specific to women.",
    image: "https://images.pexels.com/photos/415886/pexels-photo-415886.jpeg?w=800&h=500&fit=crop",
    readTime: "10 min read",
    date: "February 20, 2026",
  },
  {
    slug: "diabetes-heart-disease",
    title: "Diabetes and Heart Disease: The Dangerous Link",
    excerpt: "Why diabetic patients face higher cardiac risk and what you can do to protect your heart if you have diabetes.",
    image: "https://images.pexels.com/photos/3962181/pexels-photo-3962181.jpeg?w=800&h=500&fit=crop",
    readTime: "11 min read",
    date: "February 18, 2026",
  },
  {
    slug: "exercise-cardiac-benefits",
    title: "The Power of Exercise: Transform Your Heart Health",
    excerpt: "How regular physical activity strengthens your heart, lowers disease risk, and improves overall cardiovascular function.",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800&h=500&fit=crop",
    readTime: "10 min read",
    date: "February 15, 2026",
  },
  {
    slug: "echocardiogram-explained",
    title: "Echocardiogram Explained: What to Expect",
    excerpt: "A complete guide to understanding echocardiography tests, what the results mean, and how they guide your treatment.",
    image: "https://images.pexels.com/photos/3807513/pexels-photo-3807513.jpeg?w=800&h=500&fit=crop",
    readTime: "8 min read",
    date: "February 12, 2026",
  },
  {
    slug: "family-history-heart-disease",
    title: "Family History of Heart Disease: What Are Your Risks?",
    excerpt: "If heart disease runs in your family, learn how genetics affect your risk and what preventive measures to take.",
    image: "https://images.pexels.com/photos/3807514/pexels-photo-3807514.jpeg?w=800&h=500&fit=crop",
    readTime: "9 min read",
    date: "February 10, 2026",
  },
];

const Blog = () => (
  <section className="pt-32 pb-24">
    <div className="container">
      <SectionReveal>
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Health Blog</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Heart Health Insights
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Expert articles by Dr. Waheed Ashraf to help you understand and protect your heart.</p>
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, i) => (
          <SectionReveal key={blog.slug} delay={i * 0.1}>
            <Link to={`/blog/${blog.slug}`} className="group block">
              <div className="bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="h-52 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readTime}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> Dr. Waheed</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{blog.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{blog.excerpt}</p>
                  <span className="text-sm text-primary font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Blog;
