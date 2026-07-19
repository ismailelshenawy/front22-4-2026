import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // 🔥 علشان نبعت request للباك اند

function LoginPage() {
  const navigate = useNavigate();

  // 🟢 state لتخزين البيانات
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🟢 فنكشن تسجيل الدخول
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // 🔥 إرسال البيانات للباك اند
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: email,
          password: password,
        }
      );

      console.log("Response:", res.data);

      // 🟢 تخزين التوكن
      localStorage.setItem("token", res.data.token);

      // 🟢 تخزين بيانات المستخدم
      localStorage.setItem("user", JSON.stringify(res.data));

      // 🟢 تحويل لصفحة تانية بعد النجاح
      navigate("/products");

    } catch (error) {
      console.error("Error:", error);

      // 🛑 عرض رسالة خطأ
      alert(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div style={{ width: "300px", margin: "100px auto" }}>
      
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <div>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button style={{ marginTop: "10px" }}>
          Login
        </button>

      </form>

      <p style={{ marginTop: "10px" }}>
        معندكش حساب؟{" "}
        <button
          type="button"
          onClick={() => navigate("/register")}
        >
          اعمل حساب جديد
        </button>
      </p>

    </div>
  );
}

export default LoginPage; 