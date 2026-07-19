import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CustomerList from '../pages/Customers/CustomerList';
import AddCustomer from '../pages/Customers/AddCustomer';
import EditCustomer from '../pages/Customers/EditCustomer';
import AddProduct from './../pages/Products/AddProduct';
import EditProduct from './../pages/Products/EditProduct/EditProduct';
import ProductList from '../pages/Products/ProductList/ProductList';
import LoginPage from '../pages/Users/LoginPage';
import RegisterPage from '../pages/Users/RegisterPage';


function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<h1>الصفحة الرئيسية</h1>} />
      <Route path="/customers" element={<CustomerList />} />
      <Route path="/customers/add" element={<AddCustomer />} />
      <Route path="/customers/edit/:id" element={<EditCustomer />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/add" element={<AddProduct />} />
      <Route path="/edit-product/:id" element={<EditProduct />} />

  
    </Routes>
  );
}

export default AppRoutes;
 