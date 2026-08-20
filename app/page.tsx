"use client";
import React, { useState } from "react";

type Category = "bakelite" | "kahram" | "stones" | "torab_kahram";
type PaymentMethod = "whatsapp" | "email" | "apple_pay" | "paypal";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("bakelite");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("whatsapp");
  
  // بيانات العميل للطلب
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const products: Product[] = [
    {
      id: "b1",
      name: "مسباح بكلايت فاخر",
      price: 5,
      image: "/misbaha.jpg",
      category: "bakelite",
      description: "مسباح بكلايت بلون وأناقة متميزة لخامة البكلايت الأصيلة.",
    },
    {
      id: "k1",
      name: "مسباح كهرب أصلي",
      price: 5,
      image: "/misbaha.jpg",
      category: "kahram",
      description: "مسباح من خامة الكهرم الطبيعي الفاخر بتفاصيل ممتازة.",
    },
    {
      id: "s1",
      name: "مسباح أحجار كريمة",
      price: 5,
      image: "/misbaha.jpg",
      category: "stones",
      description: "مسباح مصنع من أحجار كريمة طبيعية ممتازة وقصة احترافية.",
    },
    {
      id: "tk1",
      name: "مسباح تراب الكهرم",
      price: 5,
      image: "/misbaha.jpg",
      category: "torab_kahram",
      description: "مسباح تراب الكهرم الفاخر برائحة وخامة زكية ومظهر أنيق.",
    },
  ];

  const MY_WHATSAPP_NUMBER = "966500000000";
  const MY_EMAIL = "nassermulla007@gmail.com";

  const addToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    alert(`تمت إضافة "${product.name}" إلى السلة!`);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    if (!customerName || !customerPhone) {
      alert("يرجى إدخال الاسم ورقم التواصل قبل متابعة الطلب.");
      return;
    }

    if (paymentMethod === "whatsapp") {
      let itemsText = cart
        .map((item) => `• ${item.product.name} (العدد: ${item.quantity}) - ${item.product.price * item.quantity} ريال`)
        .join("%0A");

      let message = `*طلب جديد من المتجر* 🛒%0A%0A` +
        `*الاسم:* ${customerName}%0A` +
        `*رقم الجوال:* ${customerPhone}%0A` +
        `*العنوان:* ${customerAddress || "لم يحدد"}%0A%0A` +
        `*المنتجات:*%0A${itemsText}%0A%0A` +
        `*المبلغ الإجمالي:* ${totalPrice} ريال سعودي`;

      window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${message}`, "_blank");
    } else if (paymentMethod === "email") {
      let itemsText = cart
        .map((item) => `- ${item.product.name} (العدد: ${item.quantity}) - ${item.product.price * item.quantity} ريال`)
        .join("\n");

      let subject = encodeURIComponent(`طلب جديد - ${customerName}`);
      let body = encodeURIComponent(
        `تفاصيل الطلب:\n\nالاسم: ${customerName}\nالجوال: ${customerPhone}\nالعنوان: ${customerAddress}\n\nالمنتجات:\n${itemsText}\n\nالمبلغ الإجمالي: ${totalPrice} ريال`
      );

      window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
    } else if (paymentMethod === "paypal") {
      // ربط إرسال إلى PayPal me أو بوابة PayPal
      alert(`سيتم توجيهك للدفع عبر PayPal بمبلغ ${totalPrice} ريال.`);
      window.open(`https://www.paypal.com`, "_blank");
    } else if (paymentMethod === "apple_pay") {
      alert("الدفع عبر Apple Pay يكتمل عند ربط بوابة الدفع (مثل Tap أو Moyasar).");
    }
  };

  const filteredProducts = products.filter((p) => p.category === activeCategory);

  const getCategoryTitle = (cat: Category) => {
    switch (cat) {
      case "bakelite": return "قسم البكلايت";
      case "kahram": return "قسم الكهرم";
      case "stones": return "قسم الأحجار";
      case "torab_kahram": return "قسم تراب الكهرم";
    }
  };

  return (
    <div className="min-h-screen bg-[#4A0E17] text-[#D4AF37] font-sans" dir="rtl">
      {/* الهيدر */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-[#D4AF37]/40 bg-[#2D080E] sticky top-0 z-40 shadow-lg">
        <button onClick={() => setIsMenuOpen(true)} className="text-[#D4AF37] p-2 text-2xl hover:bg-[#D4AF37]/10 rounded-lg transition">
          ☰
        </button>
        <h1 className="text-2xl font-bold text-[#F3E5AB]">متجر المسابيح الفاخرة</h1>
        <button onClick={() => setIsCartOpen(true)} className="relative bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#2D080E] px-5 py-2 rounded-xl font-bold hover:brightness-110 transition shadow-md flex items-center gap-2">
          🛒 السلة
          {cart.length > 0 && (
            <span className="bg-[#4A0E17] text-[#F3E5AB] text-xs px-2 py-0.5 rounded-full border border-[#D4AF37]">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      {/* القائمة الجانبية */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex">
          <div className="w-72 bg-[#2D080E] border-l border-[#D4AF37]/40 h-full p-6 flex flex-col gap-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#D4AF37]/30 pb-4">
              <h2 className="text-xl font-bold text-[#F3E5AB]">الأقسام</h2>
              <button onClick={() => setIsMenuOpen(false)} className="text-[#D4AF37] text-2xl font-bold">✕</button>
            </div>
            <button onClick={() => { setActiveCategory("bakelite"); setIsMenuOpen(false); }} className={`text-right text-lg py-3 px-4 rounded-xl ${activeCategory === "bakelite" ? "bg-[#D4AF37] text-[#2D080E] font-bold" : "text-[#F3E5AB]"}`}>📿 قسم البكلايت</button>
            <button onClick={() => { setActiveCategory("kahram"); setIsMenuOpen(false); }} className={`text-right text-lg py-3 px-4 rounded-xl ${activeCategory === "kahram" ? "bg-[#D4AF37] text-[#2D080E] font-bold" : "text-[#F3E5AB]"}`}>✨ قسم الكهرم</button>
            <button onClick={() => { setActiveCategory("stones"); setIsMenuOpen(false); }} className={`text-right text-lg py-3 px-4 rounded-xl ${activeCategory === "stones" ? "bg-[#D4AF37] text-[#2D080E] font-bold" : "text-[#F3E5AB]"}`}>💎 قسم الأحجار</button>
            <button onClick={() => { setActiveCategory("torab_kahram"); setIsMenuOpen(false); }} className={`text-right text-lg py-3 px-4 rounded-xl ${activeCategory === "torab_kahram" ? "bg-[#D4AF37] text-[#2D080E] font-bold" : "text-[#F3E5AB]"}`}>🏺 قسم تراب الكهرم</button>
          </div>
          <div className="flex-1" onClick={() => setIsMenuOpen(false)} />
        </div>
      )}

      {/* المنتجات */}
      <main className="p-6 max-w-5xl mx-auto">
        <div className="text-center my-8">
          <h2 className="text-3xl font-extrabold text-[#F3E5AB] mb-2">{getCategoryTitle(activeCategory)}</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-[#2D080E] border border-[#D4AF37]/50 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between">
              <div className="relative h-64 w-full bg-[#1A0508]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#F3E5AB] mb-2">{product.name}</h3>
                  <p className="text-[#D4AF37]/80 text-sm mb-4 leading-relaxed">{product.description}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[#D4AF37]/20 pt-4 mt-2">
                  <span className="text-2xl font-black text-[#F3E5AB]">{product.price} ريال</span>
                  <button onClick={() => addToCart(product)} className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#2D080E] font-bold py-2.5 px-6 rounded-xl shadow-md">
                    إضافة للسلة 🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* نافذة السلة والشراء */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/85 z-50 flex justify-center items-center p-4">
          <div className="bg-[#2D080E] border border-[#D4AF37] p-6 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#D4AF37]/30 pb-3 mb-4">
              <h3 className="text-xl font-bold text-[#F3E5AB]">سلة الشراء والدفع</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-[#D4AF37] text-xl font-bold">✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="text-[#D4AF37]/60 text-center py-8">السلة فارغة حالياً.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-3 mb-4 max-h-40 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <li key={item.product.id} className="bg-[#4A0E17] p-3 rounded-xl flex justify-between items-center border border-[#D4AF37]/30">
                      <div>
                        <p className="font-bold text-[#F3E5AB] text-sm">{item.product.name}</p>
                        <p className="text-xs text-[#D4AF37]/80">العدد: {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[#F3E5AB] font-extrabold">{item.product.price * item.quantity} ريال</span>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-red-400 text-xs font-bold">حذف</button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#D4AF37]/40 pt-3 mb-4 flex justify-between items-center">
                  <span className="font-bold text-lg text-[#F3E5AB]">المبلغ الإجمالي:</span>
                  <span className="text-2xl font-black text-[#D4AF37]">{totalPrice} ريال</span>
                </div>

                {/* البيانات */}
                <div className="space-y-3 mb-4 bg-[#4A0E17]/50 p-4 rounded-xl border border-[#D4AF37]/20">
                  <h4 className="text-sm font-bold text-[#F3E5AB]">بيانات العميل:</h4>
                  <input type="text" placeholder="الاسم الكامل" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full bg-[#2D080E] border border-[#D4AF37]/40 rounded-lg p-2.5 text-sm text-[#F3E5AB]" />
                  <input type="text" placeholder="رقم الجوال" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} className="w-full bg-[#2D080E] border border-[#D4AF37]/40 rounded-lg p-2.5 text-sm text-[#F3E5AB]" />
                  <input type="text" placeholder="العنوان" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} className="w-full bg-[#2D080E] border border-[#D4AF37]/40 rounded-lg p-2.5 text-sm text-[#F3E5AB]" />
                </div>

                {/* اختيار طريقة الدفع */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-sm font-bold text-[#F3E5AB] mb-2">اختر طريقة الدفع:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setPaymentMethod("whatsapp")}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${paymentMethod === "whatsapp" ? "bg-emerald-600 text-white border-white" : "bg-[#4A0E17] text-[#F3E5AB] border-[#D4AF37]/30"}`}
                    >
                      💬 واتساب
                    </button>
                    <button
                      onClick={() => setPaymentMethod("apple_pay")}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${paymentMethod === "apple_pay" ? "bg-black text-white border-white" : "bg-[#4A0E17] text-[#F3E5AB] border-[#D4AF37]/30"}`}
                    >
                      🍎 Apple Pay
                    </button>
                    <button
                      onClick={() => setPaymentMethod("paypal")}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${paymentMethod === "paypal" ? "bg-blue-600 text-white border-white" : "bg-[#4A0E17] text-[#F3E5AB] border-[#D4AF37]/30"}`}
                    >
                      🅿️ PayPal
                    </button>
                    <button
                      onClick={() => setPaymentMethod("email")}
                      className={`p-3 rounded-xl border text-xs font-bold transition ${paymentMethod === "email" ? "bg-[#D4AF37] text-[#2D080E] border-white" : "bg-[#4A0E17] text-[#F3E5AB] border-[#D4AF37]/30"}`}
                    >
                      ✉️ الإيميل
                    </button>
                  </div>
                </div>

                {/* زر تأكيد الشراء */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#2D080E] font-black py-3 rounded-xl transition shadow-lg text-lg"
                >
                  تأكيد وإتمام الطلب ({totalPrice} ريال)
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}