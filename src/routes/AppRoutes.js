import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// استيراد كومبوننت الحماية (اللي بيتأكد إن في توكن)
import ProtectedRoute from '../routes/ProtectedRoute';

// صفحات العملاء
import CustomerList from '../pages/Customers/CustomerList';
import AddCustomer from '../pages/Customers/AddCustomer';
import EditCustomer from '../pages/Customers/EditCustomer';

// صفحات المنتجات
import AddProduct from './../pages/Products/AddProduct';
import EditProduct from './../pages/Products/EditProduct/EditProduct';
import ProductList from '../pages/Products/ProductList/ProductList';

// صفحات المستخدمين (عامة)
import LoginPage from '../pages/Users/LoginPage';
import RegisterPage from '../pages/Users/RegisterPage';

// كومبوننت تحديد كل مسارات التطبيق
function AppRoutes() {
  return (
    <Routes>

      {/* أول ما الموقع يفتح → روح على صفحة اللوجين */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* ========== صفحات عامة (مفيش حماية) ========== */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ========== صفحات محمية (محتاجة توكن) ========== */}

      {/* قائمة العملاء */}
      <Route path="/customers" element={
        <ProtectedRoute>
          <CustomerList />
        </ProtectedRoute>
      } />

      {/* إضافة عميل جديد */}
      <Route path="/customers/add" element={
        <ProtectedRoute>
          <AddCustomer />
        </ProtectedRoute>
      } />

      {/* تعديل عميل (الـ :id معناها رقم العميل) */}
      <Route path="/customers/edit/:id" element={
        <ProtectedRoute>
          <EditCustomer />
        </ProtectedRoute>
      } />

      {/* قائمة المنتجات */}
      <Route path="/products" element={
        <ProtectedRoute>
          <ProductList />
        </ProtectedRoute>
      } />

      {/* إضافة منتج */}
      <Route path="/products/add" element={
        <ProtectedRoute>
          <AddProduct />
        </ProtectedRoute>
      } />

      {/* تعديل منتج */}
      <Route path="/edit-product/:id" element={
        <ProtectedRoute>
          <EditProduct />
        </ProtectedRoute>
      } />

    </Routes>
  );
}

export default AppRoutes;