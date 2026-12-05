
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (value) => {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    return replacements[char];
  });
};

export async function POST(req) {
  try {
    const {
      book,
      price,
      name,
      phone,
      address,
      quantity,
      note,
    } = await req.json();

    if (
      !book ||
      !name?.trim() ||
      !phone?.trim() ||
      !address?.trim()
    ) {
      return Response.json(
        { ok: false, error: "তথ্য অসম্পূর্ণ" },
        { status: 400 }
      );
    }

    const qty = Math.max(1, Math.min(50, Number(quantity) || 1));
    const unit = Number(price) || 0;

    const safeBook = String(book)
      .replace(/[\r\n]/g, " ")
      .slice(0, 120);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Famous Choice" <${process.env.GMAIL_USER}>`,
      to: process.env.ORDER_TO_EMAIL || process.env.GMAIL_USER,
      subject: `নতুন অর্ডার: ${safeBook}`,

      html: `
        <h2>নতুন বইয়ের অর্ডার</h2>

        <p><b>বই:</b> ${esc(safeBook)}</p>

        <p>
          <b>দাম:</b>
          ৳${unit} × ${qty} =
          <b>৳${unit * qty}</b>
        </p>

        <hr/>

        <p><b>নাম:</b> ${esc(name)}</p>
        <p><b>মোবাইল:</b> ${esc(phone)}</p>
        <p><b>ঠিকানা:</b> ${esc(address)}</p>
        <p><b>মন্তব্য:</b> ${esc(note) || "নেই"}</p>
      `,
    });

    return Response.json({ ok: true });

  } catch (err) {
    console.error("Order email error:", err);

    return Response.json(
      { ok: false, error: "অর্ডার পাঠানো যায়নি" },
      { status: 500 }
    );
  }
}
