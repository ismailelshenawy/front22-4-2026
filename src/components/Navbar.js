// src/components/Navbar.js

// نستورد React لأننا بنكتب مكوّن (component) JSX
import React from 'react';

// نستورد مكونات جاهزة من react-bootstrap علشان نبني الـ Navbar بسهولة
// Container: يركّز المحتوى ويعطيه مسافات جانبية مناسبة
// Nav, Navbar: مكونات القايمة والبار الرئيسية
import { Container, Nav, Navbar } from 'react-bootstrap';

// نستورد NavLink من react-router-dom علشان الروابط تبقى "روابط داخلية" بدون إعادة تحميل الصفحة
// NavLink بنعطيه ميزة انه يقدر يحدد لو الراوت نشط (active) وبكده نقدر نميز العنصر في الـ UI
import { NavLink, useNavigate } from 'react-router-dom';

// هذا هو المكوّن نفسه — دالة ترجع JSX يمثل الـ Navbar
function AppNavbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  // دالة لتسجيل الخروج 
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    // <Navbar> هو الحاوية الأساسية لشريط التنقل
    // bg="dark" variant="dark" => يعطي لون خلفية داكن ونص فاتح
    // expand="lg" => يجعل الـ Navbar ينهار (collapse) على شاشات صغيرة ويظهر زر toggle
    <Navbar bg="dark" variant="dark" expand="lg">
      {/* Container يوسّط المحتوى ويعطي padding أفقى */}
      <Container>

        {/* Navbar.Brand: شعار/اسم التطبيق.
            as={NavLink} to="/" => نحوله لروابط داخلية باستخدام NavLink.
            لما المستخدم يضغط يروح للصفحة الرئيسية '/' بدون reload */}
        <Navbar.Brand as={NavLink} to="/">برنامج المحاسبة</Navbar.Brand>

        {/* زر الـ toggle (اللي بيظهر على الموبايل ليفتح القائمة) */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Navbar.Collapse: هنا محتوى القائمة اللي بيتحكم فيه ال-toggle */}
        <Navbar.Collapse id="main-navbar">

          {/* Nav: الحاوية اللي هتضم روابط التصفح */}
          {/* className="me-auto" => يجعل الروابط تتحرّك للشمال ويترك المساحة على اليمين */}
          <Nav className="me-auto">

            {/* كل Nav.Link هنا مكون من react-bootstrap، لكن بنستخدم as={NavLink} علشان يتصرف كـ رابط داخلي */}
            {/* NavLink يقدّم prop داخلية isActive لو الراوت الحالي مطابق للـ to */}

            {/* رابط عرض العملاء */}
            <Nav.Link as={NavLink} to="/customers">
              العملاء
            </Nav.Link>

            {/* رابط عرض المنتجات (اللي عايز تضيفه) */}
            <Nav.Link as={NavLink} to="/products">
              المنتجات
            </Nav.Link>

            {/* رابط إضافة منتج جديد */}
            <Nav.Link as={NavLink} to="/products/add">
              ➕ إضافة منتج
            </Nav.Link>

            {/* رابط الفواتير */}
            <Nav.Link as={NavLink} to="/invoices">
              الفواتير
            </Nav.Link>

            {/* رابط إضافة عميل (زي ما كان عندك قبل كده) */}
            <Nav.Link as={NavLink} to="/customers/add">
              ➕ إضافة عميل
            </Nav.Link>
            {!token && (
              <Nav.Link as={NavLink} to="/login">
                تسجيل الدخول
              </Nav.Link>
            )}
            {token && (
            <Nav.Link onClick={handleLogout}>
    تسجيل الخروج
  </Nav.Link>
)}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

// نصدّر المكوّن كـ default علشان تقدر تستورده بسهولة في App.js
export default AppNavbar;
