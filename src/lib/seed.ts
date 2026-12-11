import { getPool, query } from "./db";
import { hashPassword } from "./auth";

const globalForSeed = globalThis as unknown as {
  __dbInitPromise?: Promise<void>;
};

export async function ensureDbInitialized(): Promise<void> {
  if (!globalForSeed.__dbInitPromise) {
    globalForSeed.__dbInitPromise = initAndSeed().catch((err) => {
      globalForSeed.__dbInitPromise = undefined;
      throw err;
    });
  }
  return globalForSeed.__dbInitPromise;
}

async function initAndSeed(): Promise<void> {
  const pool = getPool();

  // Fast check: if schema & default user already exist, skip DDL/seed work
  try {
    const check = await query<{ exists: boolean }>(
      `SELECT EXISTS (
        SELECT 1 FROM information_schema.tables
        WHERE table_schema = 'public' AND table_name = 'page_seo'
      ) AS exists`
    );
    if (check[0]?.exists) {
      const userCheck = await query<{ count: string }>(
        `SELECT COUNT(*)::text AS count FROM users`
      );
      if (Number(userCheck[0]?.count ?? 0) > 0) {
        return;
      }
    }
  } catch {
    // Proceed to full table creation and seed below
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      avatar_url TEXT DEFAULT '/images/logo.jpg',
      bio TEXT DEFAULT '',
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      price NUMERIC(10, 2) NOT NULL DEFAULT 0,
      compare_price NUMERIC(10, 2),
      currency TEXT NOT NULL DEFAULT 'USD',
      image_url TEXT NOT NULL,
      short_description TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      badge TEXT DEFAULT '',
      stock_status TEXT NOT NULL DEFAULT 'in_stock',
      is_featured BOOLEAN NOT NULL DEFAULT FALSE,
      meta_title TEXT DEFAULT '',
      meta_description TEXT DEFAULT '',
      meta_keywords TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS page_seo (
      id SERIAL PRIMARY KEY,
      page_key TEXT UNIQUE NOT NULL,
      page_name TEXT NOT NULL,
      route_path TEXT NOT NULL,
      meta_title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      meta_keywords TEXT DEFAULT '',
      og_title TEXT DEFAULT '',
      og_description TEXT DEFAULT '',
      canonical_url TEXT DEFAULT '',
      robots_index BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY DEFAULT 1,
      academy_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      address TEXT NOT NULL,
      trial_cta_text TEXT NOT NULL,
      footer_about TEXT NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS trial_bookings (
      id SERIAL PRIMARY KEY,
      parent_name TEXT NOT NULL,
      student_name TEXT NOT NULL,
      student_age TEXT NOT NULL,
      course TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      timezone TEXT NOT NULL,
      preferred_tutor TEXT NOT NULL DEFAULT 'Any',
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS product_orders (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      city_country TEXT NOT NULL,
      items_json JSONB NOT NULL,
      total_amount NUMERIC(10, 2) NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  // 1. Seed default admin user (huzaifa / 1234) if no users exist
  const userCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM users`
  );
  if (Number(userCount.rows[0]?.count ?? 0) === 0) {
    const passwordHash = await hashPassword("1234");
    await pool.query(
      `INSERT INTO users (username, password_hash, full_name, email, role, avatar_url, bio)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (username) DO NOTHING`,
      [
        "huzaifa",
        passwordHash,
        "Hafiz Huzaifa",
        "huzaifamm70@gmail.com",
        "admin",
        "/images/logo.jpg",
        "Founder & Principal Administrator at Noor Quran Academy — dedicated to Hifz-ul-Quran, Nazra Quran, Ahadis education, and authentic Islamic books.",
      ]
    );
  }

  // 2. Seed site settings
  await pool.query(
    `INSERT INTO site_settings (id, academy_name, tagline, email, phone, whatsapp, address, trial_cta_text, footer_about)
     VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (id) DO NOTHING`,
    [
      "Noor Quran Academy",
      "Illuminating Young Hearts with Hifz, Nazra & Ahadis",
      "huzaifamm70@gmail.com",
      "+92 334 1271463",
      "+92 334 1271463",
      "Global Online Campus — Serving Pakistan, UK, USA, Canada & Australia",
      "Book 3-Day Free Trial",
      "Noor Quran Academy provides structured one-on-one online Hifz-ul-Quran, Nazra Quran, Noorani Qaida, and Ahadis classes for children worldwide, alongside an authentic bookstore of Quran Pak and Hadith volumes.",
    ]
  );

  // 3. Seed categories
  const catCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM categories`
  );
  if (Number(catCount.rows[0]?.count ?? 0) === 0) {
    const initialCategories = [
      {
        name: "Quran Pak Editions",
        slug: "quran-pak",
        description:
          "Authentic 15-Line Hifz Quran Pak, color-coded Tajweed Mushafs, and translation editions printed on premium cream paper.",
        image_url: "/images/product-hifz-quran.svg",
        sort_order: 1,
      },
      {
        name: "Hadith Books (Ahadis)",
        slug: "hadith-books",
        description:
          "Complete multi-volume hardcover sets of Sahih Al-Bukhari, Sahih Muslim, Riyad-us-Saliheen, and 40 Hadith collections.",
        image_url: "/images/product-sahih-bukhari.jpg",
        sort_order: 2,
      },
      {
        name: "Qaida & Kids Learning",
        slug: "kids-learning",
        description:
          "Illustrated Noorani Qaida, kids daily Masnoon Duas, and step-by-step Nazra starter books for young learners.",
        image_url: "/images/product-noorani-qaida.svg",
        sort_order: 3,
      },
      {
        name: "Islamic Gift Sets",
        slug: "islamic-gift-sets",
        description:
          "Presentation-boxed Quran Pak and Hadith gift bundles ideal for Hifz Ameen ceremonies, Ramadan, and Eid gifts.",
        image_url: "/images/product-riyad-saliheen.jpg",
        sort_order: 4,
      },
    ];

    for (const cat of initialCategories) {
      await pool.query(
        `INSERT INTO categories (name, slug, description, image_url, sort_order)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (slug) DO NOTHING`,
        [cat.name, cat.slug, cat.description, cat.image_url, cat.sort_order]
      );
    }
  }

  // 4. Seed products (Quran Pak & Hadith books)
  const prodCount = await pool.query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM products`
  );
  if (Number(prodCount.rows[0]?.count ?? 0) === 0) {
    const cats = await pool.query<{ id: number; slug: string }>(
      `SELECT id, slug FROM categories`
    );
    const catMap = new Map(cats.rows.map((c) => [c.slug, c.id]));

    const initialProducts = [
      {
        category_id: catMap.get("quran-pak") ?? null,
        title: "15-Line Hifz Quran Pak (Emerald Hardcover)",
        slug: "15-line-hifz-quran-pak-emerald",
        price: 1850,
        compare_price: 2400,
        image_url: "/images/product-hifz-quran.svg",
        short_description:
          "Standard 15-line Indo-Pak script Hifz Mushaf designed specifically for kids memorizing the Holy Quran with clear ayah endings.",
        description:
          "Crafted for Huffaz and students enrolled in online Hifz-ul-Quran classes, this 15-Line Hifz Quran Pak features crisp, high-contrast black calligraphy on eye-friendly ivory art paper. Each page ends cleanly on a complete ayah, making Sabaq, Sabqi, and Manzil revision effortless. Bound in a durable deep emerald green hardcover with gold geometric embossing and ribbon bookmark.",
        badge: "Hifz Bestseller",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "15-Line Hifz Quran Pak Emerald Edition | Noor Quran Store",
        meta_description:
          "Buy the authentic 15-Line Hifz Quran Pak in emerald hardcover with clear Indo-Pak script, ideal for children memorizing the Quran.",
        meta_keywords: "15 line hifz quran pak, hifz mushaf, buy quran pak online",
      },
      {
        category_id: catMap.get("quran-pak") ?? null,
        title: "Color-Coded Tajweed Quran Pak (Uthmani Script)",
        slug: "color-coded-tajweed-quran-pak",
        price: 2400,
        compare_price: 2900,
        image_url: "/images/product-tajweed-quran.svg",
        short_description:
          "Easy-to-follow 7-color Tajweed rules guide built directly into the Arabic text for Nazra and Tajweed students.",
        description:
          "Designed for Nazra Quran students and young readers mastering Makharij and Tajweed, this edition highlights Ghunnah, Ikhfa, Idgham, Qalqalah, and Madd rules in gentle, readable colors. Includes a laminated Tajweed color legend card and sturdy stitched binding that lays completely flat on a wooden rehal during online classes.",
        badge: "Top for Nazra",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "Color-Coded Tajweed Quran Pak | Noor Quran Academy Store",
        meta_description:
          "Order the Color-Coded Tajweed Quran Pak for Nazra learners and children. Clear Uthmani script with Tajweed color key.",
        meta_keywords: "tajweed quran, color coded quran pak, nazra quran book",
      },
      {
        category_id: catMap.get("quran-pak") ?? null,
        title: "Holy Quran with Word-by-Word Urdu & English Translation",
        slug: "quran-urdu-english-translation",
        price: 3200,
        compare_price: 3900,
        image_url: "/images/product-translation-quran.svg",
        short_description:
          "Bilingual Quran Pak featuring clear Arabic script alongside side-by-side Urdu and English translation for family study.",
        description:
          "Ideal for families living abroad who want children and parents to connect deeply with the meaning of the Holy Quran. Presents crisp Arabic verses with faithful, accessible Urdu and English translation, brief contextual footnotes, and a stitched emerald-and-gold hardcover built for decades of daily recitation.",
        badge: "Family Edition",
        stock_status: "in_stock",
        is_featured: false,
        meta_title: "Holy Quran with Urdu & English Translation | Noor Quran Store",
        meta_description:
          "Shop the Bilingual Holy Quran with Urdu and English translation in a luxury emerald hardcover binding.",
        meta_keywords: "quran with urdu translation, quran english translation, buy quran",
      },
      {
        category_id: catMap.get("hadith-books") ?? null,
        title: "Sahih Al-Bukhari Complete 9-Volume Hardcover Set",
        slug: "sahih-al-bukhari-9-volume-set",
        price: 14500,
        compare_price: 17500,
        image_url: "/images/product-sahih-bukhari.jpg",
        short_description:
          "Authentic Arabic-English complete 9-volume library edition of Sahih Al-Bukhari in luxury emerald and gold leatherette.",
        description:
          "The most authentic collection of Prophetic traditions compiled by Imam Muhammad ibn Ismail al-Bukhari. This collector-grade 9-volume Arabic and English parallel set features gold-stamped spines, Smythe-sewn binding, and heavy cream archival paper—an essential centerpiece for every Muslim home library and academy.",
        badge: "Complete 9 Vols",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "Sahih Al-Bukhari Complete 9-Volume Set | Hadith Books Store",
        meta_description:
          "Purchase the complete 9-volume hardcover Sahih Al-Bukhari Arabic-English Hadith collection in emerald and gold binding.",
        meta_keywords: "sahih al bukhari set, buy hadith books, ahadis books online",
      },
      {
        category_id: catMap.get("hadith-books") ?? null,
        title: "Sahih Muslim Complete 7-Volume Collector Edition",
        slug: "sahih-muslim-7-volume-set",
        price: 12500,
        compare_price: 15000,
        image_url: "/images/product-sahih-muslim.jpg",
        short_description:
          "Unabridged 7-volume hardcover edition of Sahih Muslim with full Arabic text, clear English translation, and chapter indices.",
        description:
          "Compiled by Imam Muslim ibn al-Hajjaj, Sahih Muslim stands alongside Sahih al-Bukhari as a foundational pillar of Hadith literature. This 7-volume forest green and ivory leather-bound edition includes scholarly chapter headings, numbered Ahadith, and clear typography for effortless study by students and parents.",
        badge: "Collector Set",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "Sahih Muslim Complete 7-Volume Hadith Set | Noor Quran Store",
        meta_description:
          "Order the complete 7-volume Sahih Muslim Hadith collection in hardcover forest green and ivory binding.",
        meta_keywords: "sahih muslim 7 volumes, hadith books collection, islamic books",
      },
      {
        category_id: catMap.get("islamic-gift-sets") ?? null,
        title: "Riyad-us-Saliheen & 40 Hadith Nawawi Twin Gift Set",
        slug: "riyad-us-saliheen-40-hadith-set",
        price: 3800,
        compare_price: 4600,
        image_url: "/images/product-riyad-saliheen.jpg",
        short_description:
          "Two timeless Imam al-Nawawi Hadith classics paired in matching emerald, ivory, and gold geometric hardcover bindings.",
        description:
          "Perfect for teenagers, parents, and Hifz graduates, this twin hardcover bundle pairs Imam al-Nawawi's Riyad-us-Saliheen (Gardens of the Righteous) with Al-Arba'in al-Nawawiyyah (40 Hadith). Covers sincerity, manners, worship, family etiquette, and character building in daily life.",
        badge: "Gift Favorite",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "Riyad-us-Saliheen & 40 Hadith Twin Set | Noor Quran Store",
        meta_description:
          "Buy Riyad-us-Saliheen and 40 Hadith Nawawi hardcover twin gift set in emerald green and gold Islamic geometric design.",
        meta_keywords: "riyad us saliheen, 40 hadith nawawi, islamic book gift set",
      },
      {
        category_id: catMap.get("kids-learning") ?? null,
        title: "Illustrated Noorani Qaida & Kids Daily Duas Bundle",
        slug: "illustrated-noorani-qaida-kids-duas-bundle",
        price: 950,
        compare_price: 1300,
        image_url: "/images/product-noorani-qaida.svg",
        short_description:
          "Child-friendly large-print Noorani Qaida paired with an illustrated Masnoon Duas & Salah workbook for ages 4–10.",
        description:
          "The official companion workbook used by our Nazra and Qaida teachers at Noor Quran Academy. Printed on thick tear-resistant matte pages with oversized Arabic letters, Makharij mouth-diagram guides, and a bonus Kids Daily Duas booklet with Arabic, transliteration, and English meaning.",
        badge: "Academy Official",
        stock_status: "in_stock",
        is_featured: true,
        meta_title: "Noorani Qaida & Kids Daily Duas Book Bundle | Noor Quran Store",
        meta_description:
          "Order the Illustrated Noorani Qaida and Kids Daily Duas bundle for children starting Nazra Quran classes.",
        meta_keywords: "noorani qaida book, kids daily duas, quran beginner book",
      },
    ];

    for (const p of initialProducts) {
      await pool.query(
        `INSERT INTO products (
          category_id, title, slug, price, compare_price, image_url,
          short_description, description, badge, stock_status, is_featured,
          meta_title, meta_description, meta_keywords
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
        ON CONFLICT (slug) DO NOTHING`,
        [
          p.category_id,
          p.title,
          p.slug,
          p.price,
          p.compare_price,
          p.image_url,
          p.short_description,
          p.description,
          p.badge,
          p.stock_status,
          p.is_featured,
          p.meta_title,
          p.meta_description,
          p.meta_keywords,
        ]
      );
    }
  }

  // 5. Seed Page SEO entries
  const seoPages = [
    {
      page_key: "home",
      page_name: "Home Page",
      route_path: "/",
      meta_title: "Noor Quran Academy | Online Hifz & Nazra Quran Classes for Kids",
      meta_description:
        "Enroll your children in live 1-on-1 online Hifz-ul-Quran and Nazra Quran classes with certified male & female tutors. Book a 3-day free trial and shop authentic Quran Pak & Hadith books.",
      meta_keywords:
        "online quran classes for kids, online hifz program, nazra quran online, noor quran academy, quran pak store",
      og_title: "Noor Quran Academy — Online Hifz & Nazra Quran for Kids",
      og_description:
        "Structured 1-on-1 online Quran teaching for kids worldwide with certified Huffaz, Qaris, and female teachers.",
    },
    {
      page_key: "about",
      page_name: "About Us",
      route_path: "/about",
      meta_title: "About Noor Quran Academy | Our Mission, Methodology & Scholars",
      meta_description:
        "Learn how Noor Quran Academy nurtures young hearts through structured Hifz-ul-Quran, Nazra recitation, and authentic Islamic character education worldwide.",
      meta_keywords:
        "about noor quran academy, online quran school mission, certified quran teachers",
      og_title: "About Noor Quran Academy",
      og_description:
        "Dedicated to authentic 1-on-1 Quran education for children across UK, USA, Canada, Australia & beyond.",
    },
    {
      page_key: "courses",
      page_name: "Courses Overview",
      route_path: "/courses",
      meta_title: "Online Quran Courses for Kids | Hifz, Nazra, Qaida & Tajweed",
      meta_description:
        "Explore our structured online Quran programs for children: Hifz-ul-Quran memorization, Nazra Quran reading, Noorani Qaida, and Tajweed & Translation.",
      meta_keywords:
        "quran courses for kids, hifz course, nazra course, noorani qaida online, tajweed classes",
      og_title: "Online Quran Courses — Noor Quran Academy",
      og_description:
        "Personalized 1-on-1 Quran curricula tailored to your child's age, pace, and timezone.",
    },
    {
      page_key: "hifz",
      page_name: "Hifz-ul-Quran Program",
      route_path: "/courses/hifz",
      meta_title: "Online Hifz-ul-Quran Classes for Kids | Sabaq, Sabqi & Manzil",
      meta_description:
        "Structured online Quran memorization (Hifz) for kids using the proven Sabaq, Sabqi, and Manzil system with certified Huffaz and weekly parent progress reports.",
      meta_keywords:
        "online hifz classes for kids, memorize quran online, hifz ul quran academy, sabaq sabqi manzil",
      og_title: "Online Hifz-ul-Quran Program for Kids",
      og_description:
        "Help your child memorize the Holy Quran step-by-step with 1-on-1 certified Huffaz tutors.",
    },
    {
      page_key: "nazra",
      page_name: "Nazra Quran Reading",
      route_path: "/courses/nazra",
      meta_title: "Online Nazra Quran Classes for Kids | Fluent Recitation & Tajweed",
      meta_description:
        "Teach your child fluent Quran Pak reading (Nazra) with accurate Makharij and Tajweed rules through gentle, engaging 1-on-1 online lessons.",
      meta_keywords:
        "online nazra quran classes, teach kids to read quran, quran pak reading online, nazra quran tutors",
      og_title: "Online Nazra Quran Reading Course for Kids",
      og_description:
        "Build lifelong confidence in Quran recitation from Surah Al-Fatihah to complete Khatam-ul-Quran.",
    },
    {
      page_key: "tutors",
      page_name: "Our Tutors",
      route_path: "/tutors",
      meta_title: "Certified Male & Female Online Quran Tutors | Noor Quran Academy",
      meta_description:
        "Meet our vetted, Ijazah-certified male Qaris and female Alimah Quran teachers trained in child-friendly online Hifz and Nazra instruction.",
      meta_keywords:
        "female quran teachers online, certified quran tutors, hifz teachers for kids",
      og_title: "Qualified Male & Female Quran Tutors",
      og_description:
        "Compassionate, multilingual Quran scholars teaching children one-on-one in your timezone.",
    },
    {
      page_key: "pricing",
      page_name: "Fee Plans & Pricing",
      route_path: "/pricing",
      meta_title: "Affordable Online Quran Tuition & Fee Plans | Noor Quran Academy",
      meta_description:
        "Transparent monthly fee plans for online Hifz and Nazra Quran classes, 3-day free trial lessons, and sibling family discounts.",
      meta_keywords:
        "online quran classes fees, quran academy pricing, affordable hifz tuition",
      og_title: "Flexible Online Quran Fee Plans",
      og_description:
        "Choose 2, 3, or 5 classes per week with sibling discounts and a 3-day free trial.",
    },
    {
      page_key: "products",
      page_name: "Islamic Books & Products Store",
      route_path: "/products",
      meta_title: "Quran Pak & Hadith Books Store | Noor Quran Academy",
      meta_description:
        "Shop authentic 15-Line Hifz Quran Pak, Color-Coded Tajweed Quran, Sahih Al-Bukhari, Sahih Muslim, Riyad-us-Saliheen, and Noorani Qaida books.",
      meta_keywords:
        "buy quran pak online, hadith books store, sahih bukhari set, sahih muslim, noorani qaida book",
      og_title: "Noor Quran Islamic Bookstore — Quran Pak & Ahadis",
      og_description:
        "Curated hardcover Quran Pak editions and authentic Hadith collections delivered to your doorstep.",
    },
    {
      page_key: "contact",
      page_name: "Contact & Free Trial",
      route_path: "/contact",
      meta_title: "Book a Free Trial & Contact Us | Noor Quran Academy",
      meta_description:
        "Schedule a free 3-day online Hifz or Nazra Quran trial class for your child or contact our support team for class scheduling and book orders.",
      meta_keywords:
        "book free quran trial, contact noor quran academy, online quran admission",
      og_title: "Book Your Child's Free Quran Trial Class",
      og_description:
        "Connect with our academic coordinators to choose the right tutor and schedule.",
    },
  ];

  for (const page of seoPages) {
    await pool.query(
      `INSERT INTO page_seo (
        page_key, page_name, route_path, meta_title, meta_description,
        meta_keywords, og_title, og_description
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      ON CONFLICT (page_key) DO NOTHING`,
      [
        page.page_key,
        page.page_name,
        page.route_path,
        page.meta_title,
        page.meta_description,
        page.meta_keywords,
        page.og_title,
        page.og_description,
      ]
    );
  }
}
