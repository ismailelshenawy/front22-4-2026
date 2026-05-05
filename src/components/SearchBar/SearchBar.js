import React from "react";

// ده كمبوننت السيرش هنخليه يعيد استخدامه في أي مكان
const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="mb-4">
      {/* input بتاع البحث */}
      <input
        type="text"
        placeholder="ابحث هنا..."
        value={search}               // بياخد القيمة اللى جاية من الـ state في الصفحة الرئيسية
        onChange={(e) => setSearch(e.target.value)}  // أول ما المستخدم يكتب حاجة نغير قيمة search
        className="border p-2 rounded w-full"
      />
    </div>
  );
};

export default SearchBar;
