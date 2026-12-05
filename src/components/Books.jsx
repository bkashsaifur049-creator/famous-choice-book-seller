"use client";

import { useEffect, useState } from "react";
import styles from "./Books.module.css";

const books = [
  { id: 1, title: "ইলমুল ফারায়েজ", author: "মাও: কাউছার আহমদ", price: 250, image: "cat/book--1.jpeg", color: "linear-gradient(135deg,#ff4e50,#f9d423)" },
  { id: 2, title: "মাও: নেছারুদ্দীন আহমদ রহ: এর জীবনি", author: "হাকীর মোহাম্মদ আব্দুল বারী খন্দকার", price: 90, image: "cat/book--2.jpeg", color: "linear-gradient(135deg,#36d1dc,#5b86e5)" },
  { id: 3, title: "প্রচলিত বিদয়াত ", author: "ড. আবুল কালাম আজাদ বাশার", price: 110, image: "cat/book--3.jpeg", color: "linear-gradient(135deg,#11998e,#38ef7d)" },
  { id: 4, title: "কারামত ও কাশফ", author: "আলহাজ্ব মো: ইসমাঈল হোসেন", price: 255, image: "cat/book--4.jpeg", color: "linear-gradient(135deg,#8e2de2,#4a00e0)" },
  { id: 5, title: "শিকড় থেকে শিখরে", author: "মুহাম্মাদ জান্নাতুল নাঈম", price: 210, image: "cat/book--5.jpeg", color: "linear-gradient(135deg,#f12711,#f5af19)" },
  { id: 6, title: "মিনহাজুল ওয়াসুল", author: "মাও: আমজাদ হুসাইন", price: 220, image: "cat/book--6.jpeg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
   { id: 7, title: "ব্যবসার মাসআলা মাসায়েল", author: "ইসলামি ফাউন্ডেশন", price: 80, image: "cat/book--7.jpeg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
    { id: 8, title: "গল্পে আঁকা সিরাত", author: "আবদুত তাওয়াব ইউসুফ", price: 360, image: "cat/book--8.jpeg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
     { id: 9, title: "বিষাদ সিদ্ধু", author: "মীর মোশাররফ হোসেন", price: 350, image: "cat/book--9.jpeg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
      { id: 10, title: "উদাসীন পথিকের মনের কথা", author: "মীর মোশাররফ হোসেন", price: 350, image: "cat/book--10.jpeg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
   { id: 11, title: "হাদি", author: "ডা. এ কে এম ফয়সাল", price: 350, image: "cat/hadi-img.png", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
    { id: 12, title: "উচ্ছ শিক্ষার প্রয়োজনীয়তা", author: "মুফতি কিফায়াতুল্লাহ", price: 350, image: "cat/img book4.jpg", color: "linear-gradient(135deg,#00b4db,#0083b0)" },
];

function Cover({ book }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={styles.fallback} style={{ background: book.color }}>
        <span>{book.title}</span>
      </div>
    );
  }
  return (
    <img
      src={book.image}
      alt={book.title}
      className={styles.cover}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

const emptyForm = { name: "", phone: "", address: "", quantity: 1, note: "" };

export default function Books() {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const open = (book) => {
    setSelected(book);
    setForm(emptyForm);
    setStatus("idle");
  };
  const close = () => setSelected(null);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book: selected.title,
          price: selected.price,
          ...form,
        }),
      });
      const data = await res.json();
      setStatus(data.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const total = selected ? selected.price * (Number(form.quantity) || 1) : 0;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.tag}>বুক ক্যাটাগরি</span>
        <h2 className={styles.title}>
          আমাদের <span>বইয়ের সংগ্রহ</span>
        </h2>
      </div>

      <div className={styles.grid}>
        {books.map((b) => (
          <div key={b.id} className={styles.card}>
            <div className={styles.imgBox}>
              <Cover book={b} />
            </div>
            <div className={styles.info}>
              <h3 className={styles.bookTitle}>{b.title}</h3>
              <p className={styles.author}>{b.author}</p>
              <div className={styles.price}>৳{b.price}</div>
              <button className={styles.order} onClick={() => open(b)}>
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className={styles.overlay} onClick={close}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={close} aria-label="বন্ধ করুন">
              ✕
            </button>

            {status === "success" ? (
              <div className={styles.done}>
                <div className={styles.tick}>✓</div>
                <h3>অর্ডার পাঠানো হয়েছে!</h3>
                <p>আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</p>
                <button className={styles.submit} onClick={close}>
                  ঠিক আছে
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3 className={styles.formTitle}>অর্ডার ফর্ম</h3>
                <div className={styles.summary}>
                  <strong>{selected.title}</strong>
                  <span>৳{selected.price}</span>
                </div>

                <label className={styles.label}>
                  আপনার নাম *
                  <input className={styles.input} name="name" value={form.name} onChange={change} required />
                </label>

                <label className={styles.label}>
                  মোবাইল নম্বর *
                  <input className={styles.input} name="phone" type="tel" value={form.phone} onChange={change} required />
                </label>

                <label className={styles.label}>
                  ঠিকানা *
                  <textarea className={styles.input} name="address" rows={2} value={form.address} onChange={change} required />
                </label>

                <label className={styles.label}>
                  পরিমাণ
                  <input className={styles.input} name="quantity" type="number" min="1" max="50" value={form.quantity} onChange={change} />
                </label>

                <label className={styles.label}>
                  মন্তব্য (ঐচ্ছিক)
                  <textarea className={styles.input} name="note" rows={2} value={form.note} onChange={change} />
                </label>

                <div className={styles.total}>মোট: ৳{total}</div>

                {status === "error" && (
                  <p className={styles.error}>পাঠানো যায়নি, আবার চেষ্টা করুন।</p>
                )}

                <button className={styles.submit} disabled={status === "sending"}>
                  {status === "sending" ? "পাঠানো হচ্ছে..." : "অর্ডার পাঠান"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}