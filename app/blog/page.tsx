"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ArrowRight, Clock, User, Tag } from "lucide-react"

// Sample blog posts data
const BLOG_POSTS = [
  {
    id: 1,
    title: "How KZTE is Revolutionizing Payroll in Central Asia",
    excerpt: "Discover how Kazakhstan's blockchain tenge is changing the way companies pay their teams across borders.",
    category: "KZTE Updates",
    author: "Sarah Chen",
    date: "2024-11-15",
    readTime: 8,
    image: "/blockchain-currency-kzte.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Why Solana Offers the Best Foundation for Payroll Apps",
    excerpt: "With 65,000 TPS and sub-cent fees, Solana is the perfect blockchain for scalable payroll solutions.",
    category: "Blockchain Education",
    author: "Alex Rodriguez",
    date: "2024-11-10",
    readTime: 6,
    image: "/solana-blockchain-network.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Remote Work Payment Best Practices",
    excerpt: "Essential tips for companies managing distributed teams across multiple time zones and currencies.",
    category: "Payroll Tips",
    author: "Emma Thompson",
    date: "2024-11-08",
    readTime: 5,
    image: "/remote-work-team.png",
  },
  {
    id: 4,
    title: "Case Study: How TechCorp Kazakhstan Reduced Payment Times by 80%",
    excerpt: "See how a leading tech company streamlined their global payroll using Alga and KZTE.",
    category: "Company Spotlights",
    author: "James Wilson",
    date: "2024-11-05",
    readTime: 7,
    image: "/corporate-office-business.jpg",
  },
  {
    id: 5,
    title: "Freelancer Spotlight: Building a Global Career with Instant Payments",
    excerpt: "Meet Aidar, a freelance designer who increased his income by 40% after switching to KZTE payments.",
    category: "Freelancer Stories",
    author: "Linda Park",
    date: "2024-11-02",
    readTime: 6,
    image: "/freelancer-designer-working.jpg",
  },
  {
    id: 6,
    title: "Alga v2.0 Released: New Features for Enterprise Teams",
    excerpt: "Multi-currency support, advanced reporting, and team management tools are now live.",
    category: "Product Updates",
    author: "Marcus Green",
    date: "2024-10-30",
    readTime: 4,
    image: "/product-update-release.jpg",
  },
  {
    id: 7,
    title: "Understanding Stablecoin Economics",
    excerpt: "A deep dive into how KZTE maintains its 1:1 peg with the Kazakhstani Tenge.",
    category: "Blockchain Education",
    author: "Dr. Pavel Kosikov",
    date: "2024-10-27",
    readTime: 9,
    image: "/economy-finance.png",
  },
  {
    id: 8,
    title: "Crypto Payroll Tax Guide for Freelancers",
    excerpt: "What you need to know about taxes when receiving payments in cryptocurrency.",
    category: "Payroll Tips",
    author: "Maria Volkova",
    date: "2024-10-24",
    readTime: 7,
    image: "/tax-accounting-finance.jpg",
  },
]

const CATEGORIES = [
  "All Posts",
  "KZTE Updates",
  "Payroll Tips",
  "Blockchain Education",
  "Company Spotlights",
  "Freelancer Stories",
  "Product Updates",
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Posts")
  const [searchQuery, setSearchQuery] = useState("")

  // Filter posts based on category and search
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === "All Posts" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Separate featured and regular posts
  const featuredPosts = filteredPosts.filter((post) => post.featured).slice(0, 2)
  const regularPosts = filteredPosts.filter((post) => !post.featured || selectedCategory !== "All Posts")

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer">
              Alga
            </div>
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <a href="/#features" className="text-black hover:text-foreground transition">
              Features
            </a>
            <a href="/blog" className="text-foreground font-semibold">
              Blog
            </a>
            <a href="/#how-it-works" className="text-black hover:text-foreground transition">
              How It Works
            </a>
          </div>
          <div className="flex gap-3">
            <Link href="/auth">
              <button className="px-6 py-2 rounded-[15px] border border-border hover:border-primary text-black hover:text-foreground transition">
                Login
              </button>
            </Link>
            <Link href="/auth">
              <button className="px-6 py-2 rounded-[15px] bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] pt-32 pb-12 overflow-hidden flex items-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
          <div className="space-y-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
              Insights on Payroll,{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Blockchain & Finance
              </span>
            </h1>
            <p className="text-xl text-[#8f908f] max-w-2xl mx-auto">
              Stay updated with the latest trends in decentralized payroll, KZTE innovations, and tips for managing
              global teams.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto w-full">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8f908f] w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-[15px] bg-card border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-[15px] font-medium transition whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-black text-background"
                    : "bg-card border border-border text-[#8f908f] hover:border-primary hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === "All Posts" && featuredPosts.length > 0 && (
        <section className="py-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <div className="group h-full cursor-pointer">
                    <div className="relative overflow-hidden rounded-2xl mb-6 h-64 md:h-80">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-primary" />
                        <span className="text-sm font-semibold text-primary">{post.category}</span>
                      </div>
                      <h3 className="text-2xl font-bold group-hover:text-primary transition">{post.title}</h3>
                      <p className="text-[#8f908f] line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center gap-4 pt-4 text-sm text-[#8f908f]">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {post.readTime} min read
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <>
              {selectedCategory === "All Posts" && <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`}>
                    <div className="group h-full cursor-pointer flex flex-col">
                      <div className="relative overflow-hidden rounded-xl mb-4 h-48 flex-shrink-0">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between space-y-3">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-primary" />
                          <span className="text-xs font-semibold text-primary uppercase">{post.category}</span>
                        </div>
                        <h3 className="text-lg font-bold group-hover:text-primary transition line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[#8f908f] line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center gap-4 pt-2 text-xs text-[#8f908f]">
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime} min
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition mt-4">
                        <span className="text-sm font-semibold">Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-secondary">No articles found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All Posts")
                }}
                className="mt-4 px-6 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Subscribe to Our Newsletter</h2>
            <p className="text-xl text-[#8f908f]">
              Get the latest updates on blockchain payroll, KZTE, and crypto insights delivered to your inbox.
            </p>
          </div>

          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-[15px] bg-card border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
            />
            <button className="px-8 py-3 rounded-[15px] bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8 animate-stagger">
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Alga</h3>
              <p className="text-sm text-[#8f908f]">Forward-thinking payroll powered by KZTE and Solana</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="#how-it-works" className="text-[#8f908f] hover:text-[#62a0ea] transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#how-it-works-companies" className="text-[#8f908f] hover:text-foreground transition">
                    For Companies
                  </a>
                </li>
                <li>
                  <a href="#how-it-works-freelancers" className="text-[#8f908f] hover:text-foreground transition">
                    For Freelancers
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Resources</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="/blog" className="text-[#8f908f]  hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                {/* <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Documentation
                  </a>
                </li> 
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    FAQ
                  </a>
                </li> */}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="mailto:davidnzube2007@outlook.com" className="text-[#8f908f] hover:text-foreground transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary">
            <p>© 2025 Alga. Built for Superteam KZ x Intebix Bounty</p>
            <p>Powered by KZTE & Solana</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
