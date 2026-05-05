import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Container, Alert, Spinner } from 'react-bootstrap';
 import SearchBar from "../../components/SearchBar/SearchBar"; 



function CustomerList() {
  // ✅ هنا بنخزن العملاء اللي جايين من الباك
  const [customers, setCustomers] = useState([]);

  // ✅ هنا بنخزن رسالة خطأ أو نجاح
  const [message, setMessage] = useState('');

  // ✅ هنا بنخزن حالة التحميل (لما البيانات لسه ماوصلتش)
  const [loading, setLoading] = useState(true);

  // ✅ هنا بنخزن النص اللي المستخدم بيكتبه في البحث
  const [search, setSearch] = useState("");

  // const [SearchTerm, setSearchTerm] = useState("");


  // ✅ أول ما الصفحة تفتح نستدعي العملاء من الباك
  useEffect(() => {
    fetchCustomers();
  }, []);

  // ✅ دالة بتجيب العملاء من الـ API
  const fetchCustomers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/customers');
      setCustomers(response.data); // تخزين العملاء اللي جايين من السيرفر
    } catch (error) {
      console.error(error);
      setMessage('❌ فشل في تحميل العملاء'); // لو حصل خطأ
    } finally {
      setLoading(false); // مهما حصل نوقف حالة التحميل
    }
  };

  // ✅ دالة لحذف عميل
  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا العميل؟')) return; // تأكيد قبل الحذف

    try {
      await axios.delete(`http://localhost:5000/api/customers/${id}`);
      setMessage('✅ تم حذف العميل بنجاح');
      fetchCustomers(); // بعد الحذف نعيد تحميل القائمة
    } catch (error) {
      console.error(error);
      setMessage('❌ حدث خطأ أثناء حذف العميل');
    }
  };

  // ============= 🔍 جزء البحث يبدأ هنا =============
  // ✅ فلترة العملاء حسب النص المكتوب في خانة البحث
  const filteredCustomers = customers.filter((customer) =>
    customer.name?.toLowerCase().includes(search.toLowerCase()) || // بحث بالاسم
    customer.phone?.toLowerCase().includes(search.toLowerCase())   // بحث بالموبايل
  );
  // ============= 🔍 جزء البحث ينتهي هنا =============

  return (
    <>  
      {/* ✅ خانة البحث موجودة دايمًا فوق */}
      <div className="mt-3 mb-3">
        <input
          type="text"
          placeholder="ابحث عن عميل..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} // تحديث قيمة البحث مع كل كتابة
          style={{ width: "300px", padding: "5px" }}
        />
      </div>
      {/* ================== 🔍 بداية السيرش الجديد (الكمبوند) ================== */}
       {/* <SearchBar onSearch={(value) => setSearchTerm(value)} /> */}
      {/* ================== 🔍 نهاية السيرش الجديد (الكمبوند) ================== */}
      <Container className="mt-5">
        <h3 className="mb-4">📋 قائمة العملاء</h3>

        {/* ✅ لو فيه رسالة نجاح أو خطأ نعرضها */}
        {message && <Alert variant="info">{message}</Alert>}

        {/* ✅ لو لسه بيحمل نعرض الـ Spinner */}
        {loading ? (
          <Spinner animation="border" />
        ) : (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الهاتف</th>
                <th>الرصيد السابق</th>
                <th>المدفوع</th>
                <th className="text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {/* ✅ هنا بنعرض العملاء بعد الفلترة */}
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer._id}>
                    <td>{customer.name || "بدون اسم"}</td>
                    <td>{customer.phone || "—"}</td>
                    <td>{customer.previous_balance || 0}</td>
                    <td>{customer.paid || 0}</td>
                    <td className="text-center">
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        href={`/customers/edit/${customer._id}`}
                      >
                        تعديل
                      </Button>

                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(customer._id)}
                      >
                        حذف
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                // ✅ لو البحث رجّع صفر نتائج
                <tr>
                  <td colSpan="5" className="text-center">
                    ❌ لا يوجد عملاء مطابقين للبحث
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Container>
    </>
  );
}

export default CustomerList;
