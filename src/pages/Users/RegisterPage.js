// بنستورد useState من React عشان نخزن البيانات اللي المستخدم بيدخلها
import { useState } from "react";

function RegisterPage() {

  // state لتخزين اسم المستخدم
  const [name, setName] = useState("");

  // state لتخزين الإيميل
  const [email, setEmail] = useState("");

  // state لتخزين الباسورد
  const [password, setPassword] = useState("");

  // state علشان نعرض رسالة للمستخدم (نجاح / خطأ)
  const [message, setMessage] = useState("");

  // الفنكشن دي بتتنفذ لما المستخدم يضغط Register
  const handleRegister = async (e) => {
    e.preventDefault(); 
    // preventDefault → تمنع الفورم من عمل refresh

    try {
      // بنبعت request للباك إند
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST", // نوع الريكوست (إرسال بيانات)
        
        headers: {
          "Content-Type": "application/json", 
          // بنقول للسيرفر إننا بنبعت JSON
        },

        body: JSON.stringify({
          name,
          email,
          password,
        }),
        // بنحول البيانات لـ JSON علشان تتبعت
      });

      // بنستقبل الرد من السيرفر
      const data = await res.json();

      // نعرض رسالة السيرفر (نجاح أو خطأ)
      setMessage(data.message);

      // لو التسجيل تم بنجاح نفرغ الحقول
      if (res.ok) {
        setName("");
        setEmail("");
        setPassword("");
      }

    } catch (error) {
      // لو حصل خطأ في الاتصال
      console.error(error);
      setMessage("Server error");
    }
  };

  return (
    // div لتوسيط الفورم في نص الصفحة
    <div style={{ width: "300px", margin: "100px auto" }}>

      <h2>Register</h2>

      {/* عرض رسالة للمستخدم */}
      {message && (
        <p style={{ color: "green" }}>
          {message}
        </p>
      )}

      {/* الفورم */}
      <form onSubmit={handleRegister}>

        {/* input لاسم المستخدم */}
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          // كل ما المستخدم يكتب → نخزن القيمة في state
        />

        <div style={{ marginTop: "10px" }}>
          {/* input للإيميل */}
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          {/* input للباسورد */}
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* زرار إنشاء الحساب */}
        <button style={{ marginTop: "10px" }}>
          Register
        </button>

      </form>
    </div>
  );
}

// بنصدر الكومبوننت علشان نستخدمه في الراوتنج
export default RegisterPage;