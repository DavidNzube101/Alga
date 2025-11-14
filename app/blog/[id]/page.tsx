"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Clock, User, Tag, Twitter, Linkedin } from "lucide-react"

// Mock blog posts (same data as blog page)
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
    content: `KZTE represents a breakthrough in financial technology for Central Asia. As the first tenge-backed stablecoin, it combines the stability of traditional currency with the speed and efficiency of blockchain technology.

## The Problem It Solves

Traditional international payments can take days and involve multiple intermediaries, each taking a cut. For companies with teams spread across Central Asia, this creates friction and hidden costs. KZTE eliminates these barriers by enabling instant, transparent transactions on the Solana blockchain.

## Key Advantages

The genius of KZTE lies in its 1:1 backing. Every KZTE in circulation is backed by one Kazakhstani Tenge held in reserve by Intebix. This means:

- **Stability**: No volatility like other cryptocurrencies
- **Transparency**: Fully regulated and auditable
- **Accessibility**: Works seamlessly with existing banking infrastructure
- **Speed**: Transactions settle in seconds, not days

## Real-World Impact

Consider TechCorp Kazakhstan, a software company with 50 developers spread across Almaty, Nur-Sultan, and Shymkent. Previously, paying contractors in different regions required multiple bank transfers, currency conversions, and administrative overhead.

With Alga and KZTE, they now:
- Process payroll in 30 seconds
- Pay $0.00025 per transaction on average
- Eliminate currency conversion delays
- Provide complete transparency to team members

## The Future

As more companies and freelancers adopt KZTE, we expect to see:
- Broader merchant acceptance across Central Asia
- Integration with traditional finance platforms
- Increased adoption by regional enterprises
- Lower overall costs for international commerce

The payroll revolution has begun, and KZTE is leading the way.`,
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
    content: `When building Alga, choosing the right blockchain was critical. After evaluating options, Solana emerged as the clear winner for payroll applications. Here's why.

## The TPS Problem

Traditional blockchains like Bitcoin and Ethereum have throughput limitations:
- Bitcoin: 7 TPS
- Ethereum: 15-30 TPS
- Visa network: ~24,000 TPS

Solana achieves 65,000 TPS through a unique consensus mechanism called Proof of History. This isn't theoretical—it's production-ready and battle-tested.

For payroll, this means processing thousands of salaries simultaneously without delays or congestion.

## Fee Structure

Solana's transaction fees average $0.00025. Compare this to:
- Ethereum: $10-50 per transaction
- Bitcoin: $5-20 per transaction

For a company paying 100 employees, a Solana-based system costs pennies while competitors would cost hundreds.

## Developer Experience

Solana's developer tools are mature and well-documented. The ecosystem includes:
- Anchor framework for contract development
- Comprehensive SDKs
- Active community support
- Regular improvements and updates`,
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
    content: `Managing remote teams presents unique payroll challenges. Here are proven best practices for companies with distributed workforces.

## Establish Clear Payment Schedules

Remote workers value predictability. Set consistent payment dates and stick to them:
- Monthly: Standard but requires more working capital
- Bi-weekly: More frequent, better for cash flow
- Weekly: Best for maintaining morale
- On-demand: Increases satisfaction but requires systems

## Use Global Payment Solutions

Forget traditional banking for international payments. Modern solutions like Alga offer:
- Instant settlement
- Transparent pricing
- Multi-currency support
- Automatic tax handling

## Keep Time Zones in Mind

Document payment timing clearly. If your team spans 12 hours of time zones, a "Friday payment" means different things to different people.

## Plan for Compliance

Different countries have different payroll requirements:
- Tax withholding
- Minimum wage laws
- Benefits requirements
- Record keeping

Use tools and services that handle compliance automatically.`,
  },
]

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = params as any
  const postId = Number.parseInt(resolvedParams.id)
  const post = BLOG_POSTS.find((p) => p.id === postId)

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Post Not Found</h1>
          <p className="text-secondary">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog">
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-background font-semibold">
              Back to Blog
            </button>
          </Link>
        </div>
      </div>
    )
  }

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
            <a href="/#features" className="text-secondary hover:text-foreground transition">
              Features
            </a>
            <Link href="/blog" className="text-secondary hover:text-foreground transition">
              Blog
            </Link>
            <a href="/#how-it-works" className="text-secondary hover:text-foreground transition">
              How It Works
            </a>
          </div>
          <div className="flex gap-3">
            <Link href="/auth">
              <button className="px-6 py-2 rounded-full border border-border hover:border-primary text-secondary hover:text-foreground transition">
                Login
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <div className="pt-32 pb-8 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link href="/blog">
            <button className="flex items-center gap-2 text-secondary hover:text-foreground transition">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </button>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">{post.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">{post.title}</h1>
            <p className="text-lg text-secondary">{post.excerpt}</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-4">
            <div className="flex items-center gap-6 text-sm text-secondary">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime} min read
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-secondary">Share:</span>
              <button className="p-2 rounded-full bg-card hover:bg-primary/20 transition">
                <Twitter className="w-4 h-4 text-primary" />
              </button>
              <button className="p-2 rounded-full bg-card hover:bg-primary/20 transition">
                <Linkedin className="w-4 h-4 text-primary" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-2xl overflow-hidden">
          <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-auto" />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-invert max-w-none space-y-6">
          {post.content.split("\n\n").map((paragraph, idx) => {
            if (paragraph.startsWith("##")) {
              return (
                <h2 key={idx} className="text-2xl font-bold pt-4 pb-2">
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }
            if (paragraph.startsWith("###")) {
              return (
                <h3 key={idx} className="text-xl font-semibold pt-3 pb-1">
                  {paragraph.replace("### ", "")}
                </h3>
              )
            }
            if (paragraph.startsWith("- ")) {
              return (
                <ul key={idx} className="list-disc list-inside space-y-2 text-secondary">
                  {paragraph.split("\n").map((item, i) => (
                    <li key={i}>{item.replace("- ", "")}</li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={idx} className="text-secondary leading-relaxed">
                {paragraph}
              </p>
            )
          })}
        </div>
      </div>

      {/* Related Posts */}
      <section className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.filter((p) => p.id !== postId)
              .slice(0, 3)
              .map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`}>
                  <div className="group h-full cursor-pointer flex flex-col">
                    <div className="relative overflow-hidden rounded-xl mb-4 h-48 flex-shrink-0">
                      <img
                        src={relatedPost.image || "/placeholder.svg"}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-primary" />
                        <span className="text-xs font-semibold text-primary uppercase">{relatedPost.category}</span>
                      </div>
                      <h3 className="text-lg font-bold group-hover:text-primary transition line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center gap-4 pt-2 text-xs text-secondary">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {relatedPost.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {relatedPost.readTime} min
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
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
            <p className="text-xl text-secondary">
              Get the latest updates on blockchain payroll, KZTE, and crypto insights delivered to your inbox.
            </p>
          </div>

          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full bg-card border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-secondary"
            />
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Alga</h3>
              <p className="text-sm text-secondary">Forward-thinking payroll powered by KZTE and Solana</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    For Companies
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    For Freelancers
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Resources</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="/blog" className="hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-foreground transition">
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
