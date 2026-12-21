require("dotenv").config({ path: ".env.local" });
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { Pool } = require("pg");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

const samplePosts = [
  {
    title: "5 Essential Web Development Tools for 2024",
    slug: "essential-web-development-tools-2024",
    excerpt: "Discover the most powerful web development tools that will boost your productivity in 2024.",
    content: "In this article, we explore the essential web development tools that every developer should keep in their workflow.\n\nFirst on our list is VS Code. Visual Studio Code remains the standard editor for web developers due to its flexibility, speed, and extensive extension ecosystem.\n\nNext is Docker. Containerization has transformed how teams develop and deploy applications, guaranteeing consistency across local and production environments.",
    image_url: "/images/redesign/stock-code.jpg",
    tags: "Development,Tools,Productivity",
  },
  {
    title: "How to Optimize Your Website Performance",
    slug: "how-to-optimize-website-performance",
    excerpt: "Learn practical techniques to improve your website's loading speed and overall performance.",
    content: "Website performance is critical for user experience and SEO. In this guide, we cover practical techniques to improve loading speed and Core Web Vitals.\n\nImage optimization is crucial. Properly sized and compressed images significantly reduce page load times without sacrificing visual quality.\n\nImplementing lazy loading ensures off-screen assets wait until visitors approach them, improving initial paint speed.",
    image_url: "/images/redesign/stock-analytics.jpg",
    tags: "Performance,Optimization,SEO",
  },
  {
    title: "Responsive Web Design Best Practices",
    slug: "responsive-web-design-best-practices",
    excerpt: "Master the art of creating websites that look great on any device with these best practices.",
    content: "Responsive web design is essential for mobile-first audiences. This article covers the best practices for crisp layouts across phones, tablets, and wide desktops.\n\nUse flexible grid layouts with relative units so every section adapts fluidly across screen widths.\n\nDesign breakpoints around real content density so typography stays readable on every device.",
    image_url: "/images/redesign/stock-uiux.jpg",
    tags: "Design,Responsive,Mobile",
  },
];

async function run() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL missing in .env.local");
  }

  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  try {
    const schemaPath = path.join(process.cwd(), "app", "lib", "schema.sql");
    const schemaSql = fs.readFileSync(schemaPath, "utf8");
    await pool.query(schemaSql);
    console.log("Applied app/lib/schema.sql");

    const adminUser = process.env.ADMIN_USERNAME || "celiadmin";
    const adminPass = process.env.ADMIN_PASSWORD || "celiadmin123";
    const hashed = hashPassword(adminPass);

    await pool.query(
      `
        INSERT INTO users (userid, password)
        VALUES ($1, $2)
        ON CONFLICT (userid)
        DO UPDATE SET password = EXCLUDED.password
      `,
      [adminUser, hashed]
    );
    console.log(`Seeded admin user: ${adminUser}`);

    const countRes = await pool.query("SELECT COUNT(*)::int AS total FROM blog_posts");
    if (countRes.rows[0].total === 0) {
      for (const post of samplePosts) {
        await pool.query(
          `
            INSERT INTO blog_posts (title, slug, excerpt, content, image_url, tags)
            VALUES ($1, $2, $3, $4, $5, $6)
            ON CONFLICT (slug) DO NOTHING
          `,
          [post.title, post.slug, post.excerpt, post.content, post.image_url, post.tags]
        );
      }
      console.log(`Seeded ${samplePosts.length} blog posts`);
    }

    const tablesRes = await pool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name"
    );
    console.log("Public tables:", tablesRes.rows.map((r) => r.table_name));
  } finally {
    await pool.end();
  }
}

run().catch((err) => {
  console.error("Setup failed:", err.message);
  process.exit(1);
});
