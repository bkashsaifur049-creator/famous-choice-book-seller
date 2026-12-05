import styles from "./Articles.module.css";

const articles = [
  {
    id: 1,
    category: "টিপস",
    date: "৫ ডিসেম্বর ২০২৬",
    title: "সঠিক পণ্য বেছে নেওয়ার সহজ উপায়",
    paragraphs: [
      "কেনাকাটার সময় অনেকেই তাড়াহুড়ো করে পণ্য বেছে নেন, পরে দেখা যায় সেটা প্রত্যাশা অনুযায়ী হয়নি। তাই কেনার আগে একটু সময় নিয়ে পণ্যের মান, দাম আর ব্যবহারকারীদের মতামত যাচাই করা উচিত।",
      "আমরা Famous Choice এ চেষ্টা করি প্রতিটি পণ্য যাচাই করে আপনার হাতে তুলে দিতে, যাতে আপনি নিশ্চিন্তে কেনাকাটা করতে পারেন।",
    ],
  },
  {
    id: 2,
    category: "নতুন",
    date: "৩ ডিসেম্বর ২০২৬",
    title: "আমাদের নতুন সংগ্রহ এসেছে",
    paragraphs: [
      "এই মৌসুমে আমরা নিয়ে এসেছি নতুন ও আকর্ষণীয় কিছু সংগ্রহ। প্রতিটি পণ্য বাছাই করা হয়েছে গ্রাহকদের পছন্দ ও চাহিদার কথা মাথায় রেখে।",
      "নতুন সংগ্রহ দেখতে আমাদের দোকানে আসতে পারেন, অথবা যোগাযোগ করে জেনে নিতে পারেন কোন পণ্য এখন পাওয়া যাচ্ছে।",
    ],
  },
  {
    id: 3,
    category: "সেবা",
    date: "১ ডিসেম্বর ২০২৬",
    title: "দ্রুত ডেলিভারি, নিশ্চিন্ত কেনাকাটা",
    paragraphs: [
      "আলীপুর, নাঙ্গলকোট ও কুমিল্লার আশপাশের এলাকায় আমরা দ্রুত পণ্য পৌঁছে দেওয়ার চেষ্টা করি। আপনার সময় আমাদের কাছে মূল্যবান।",
      "অর্ডার করার পর যেকোনো প্রশ্ন থাকলে আমাদের সাথে সরাসরি যোগাযোগ করতে পারবেন, আমরা যথাসাধ্য দ্রুত সাড়া দেব।",
    ],
  },
];

export default function Articles() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.tag}>আর্টিকেল</span>
        <h2 className={styles.title}>
          আমাদের <span>সাম্প্রতিক লেখা</span>
        </h2>
      </div>

      <div className={styles.list}>
        {articles.map((a) => (
          <article key={a.id} className={styles.article}>
            <div className={styles.meta}>
              <span className={styles.cat}>{a.category}</span>
              <span className={styles.date}>{a.date}</span>
            </div>
            <h3 className={styles.articleTitle}>{a.title}</h3>
            {a.paragraphs.map((p, i) => (
              <p key={i} className={styles.para}>
                {p}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}