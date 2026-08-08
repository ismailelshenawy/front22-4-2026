import React from "react"; // استيراد مكتبة React الأساسية
import { Navigate } from "react-router-dom"; // استيراد كومبوننت Navigate من مكتبة الراوتر عشان نعمل تحويل (redirect)

// كومبوننت حماية المسارات (Protected Route)
// وظيفته: يمنع أي حد يدخل على صفحات معينة لو مش عامل لوجين
function ProtectedRoute({ children }) {
  // children = المحتوى اللي هيتحط جوه الكومبوننت ده (الصفحة اللي عايزين نحميها)

  // نجيب التوكن من الـ localStorage (المكان اللي بنخزن فيه بيانات اللوجين)
  const token = localStorage.getItem("token");

  // لو مفيش توكن موجود (يعني المستخدم مش مسجل دخول)
  if (!token) {
    // حوّل المستخدم مباشرة لصفحة اللوجين
    return <Navigate to="/login" />;
  }

  // لو التوكن موجود → اعرض الصفحة المحمية عادي
  return children;
}

// تصدير الكومبوننت عشان نستخدمه في باقي المشروع
export default ProtectedRoute;