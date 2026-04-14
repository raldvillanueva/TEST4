const express    = require("express");
const cors       = require("cors");
const nodemailer = require("nodemailer");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

let otpStore = {};

/* ── EMAIL SETUP ── */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "villanuevagerald73@gmail.com",
    pass: "krncdvhwboknalrm"
  }
});

/* ─────────────────────────────────────────
   EXISTING ROUTES
   ───────────────────────────────────────── */

/* SEND OTP */
app.post("/send-otp", async (req, res) => {
  console.log("🔥 BACKEND HIT");
  const { email } = req.body;
  if (!email) return res.json({ success: false });

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[email] = otp;

  try {
    await transporter.sendMail({
      from:    "SugarLoomPh",
      to:      email,
      subject: "OTP Code",
      text:    `Your OTP is: ${otp}`
    });
    console.log("✅ EMAIL SENT:", otp);
    res.json({ success: true });
  } catch (err) {
    console.log("❌ ERROR:", err);
    res.json({ success: false });
  }
});

/* VERIFY OTP */
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (otpStore[email] == otp) return res.json({ success: true });
  res.json({ success: false });
});

/* GEMINI CHAT */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "DITO MO LAGAY API MO SHITS");
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  console.log("💬 CHAT HIT:", message);
  if (!message) return res.json({ reply: "No message received." });

  try {
    const chat = model.startChat({
      history: [
        { role: "user",  parts: [{ text: `You are SugarLoom Assistant, a friendly AI chatbot for SugarLoom Ph — a Manila-based cookie and brownie shop. Only answer questions related to the bakery. Keep replies short and friendly with food emojis.` }] },
        { role: "model", parts: [{ text: "Hi! I'm the SugarLoom Assistant 🍪 How can I help you today?" }] }
      ]
    });
    const result = await chat.sendMessage(message);
    const reply  = result.response.text();
    console.log("✅ Gemini reply:", reply);
    res.json({ reply });
  } catch (err) {
    console.log("❌ Gemini error:", err.message);
    res.json({ reply: "Sorry, AI is unavailable right now 😔" });
  }
});

/* HEALTH CHECK */
app.get("/", (_req, res) => res.send("Server is running ✅"));

/* ─────────────────────────────────────────
   LALAMOVE DEMO ROUTES
   (Simulates real Lalamove responses — no API key needed)
   ───────────────────────────────────────── */

/* In-memory store: orderRef → { bookedAt, customerName, deliveryAddress } */
const demoBookings = {};

/* Status progression based on elapsed time since booking */
function getDemoStatus(bookedAt) {
  const elapsed = (Date.now() - bookedAt) / 1000; // seconds
  if (elapsed < 30)  return { status: "ASSIGNING_DRIVER", driver: null };
  if (elapsed < 90)  return {
    status: "ON_GOING",
    driver: { name: "Juan dela Cruz", phone: "+639171234567", plate: "ABC 1234" }
  };
  if (elapsed < 150) return {
    status: "PICKED_UP",
    driver: { name: "Juan dela Cruz", phone: "+639171234567", plate: "ABC 1234" }
  };
  return {
    status: "COMPLETED",
    driver: { name: "Juan dela Cruz", phone: "+639171234567", plate: "ABC 1234" }
  };
}

/**
 * POST /lalamove/create-order
 * Body: { customerName, customerPhone, deliveryAddress }
 * Returns a simulated Lalamove booking response.
 */
app.post("/lalamove/create-order", (req, res) => {
  const { customerName, customerPhone, deliveryAddress } = req.body;
  if (!customerName || !customerPhone || !deliveryAddress) {
    return res.json({ success: false, error: "Missing required fields." });
  }

  const orderRef = "LLM-" + Date.now();
  demoBookings[orderRef] = { bookedAt: Date.now(), customerName, deliveryAddress };

  console.log("🛵 Demo Lalamove booking created:", orderRef, "→", customerName, deliveryAddress);

  res.json({
    success:   true,
    orderRef:  orderRef,
    shareLink: "https://share.lalamove.com/demo/" + orderRef,
    price:     "80.00",
    currency:  "PHP"
  });
});

/**
 * GET /lalamove/track/:orderRef
 * Returns simulated tracking status that progresses over time.
 */
app.get("/lalamove/track/:orderRef", (req, res) => {
  const booking = demoBookings[req.params.orderRef];
  if (!booking) return res.json({ success: false, error: "Order not found." });

  const { status, driver } = getDemoStatus(booking.bookedAt);
  console.log("📍 Demo tracking:", req.params.orderRef, "→", status);

  res.json({ success: true, status, driver });
});

app.listen(5000, () => {
  console.log("🔥 Server running on http://localhost:5000");
});
