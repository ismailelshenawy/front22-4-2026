import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom'; // 📌 لاستخدام باراميترات الرابط والتنقل بين الصفحات
import { Form, Button, Container, Alert } from 'react-bootstrap';

function EditCustomer() {
  // 📌 جلب الـ id من الرابط (مثال: /customers/edit/123 → id = 123)
  const { id } = useParams();

  // 📌 دالة للتنقل بين الصفحات بعد التعديل
  const navigate = useNavigate();

  // 📌 حالة (state) لتخزين بيانات العميل في النموذج
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    previous_balance: 0,
    paid: 0
  });

  // 📌 حالة لتخزين الرسائل (نجاح أو خطأ)
  const [message, setMessage] = useState('');

  // 📌 حالة لمعرفة إذا كان تحميل البيانات شغال
  const [loading, setLoading] = useState(true);

  // 📌 useEffect بيشتغل أول ما الصفحة تفتح علشان يجيب بيانات العميل من السيرفر
  useEffect(() => {
    axios.get(`http://localhost:5000/api/customers/${id}`)
      .then(res => {
        // 📌 حفظ البيانات اللي جت من السيرفر في الـ state
        setFormData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setMessage('❌ فشل في تحميل بيانات العميل');
        setLoading(false);
      });
  }, [id]); // 📌 يتنفذ كل ما الـ id يتغير

  // 📌 دالة لتحديث قيم الفورم عند الكتابة
  const handleChange = (e) => {
    setFormData({
      ...formData, // الإبقاء على القيم القديمة
      [e.target.name]: e.target.value // تحديث الحقل اللي اتعدل
    });
  };

  // 📌 دالة لإرسال التعديلات للسيرفر
  const handleSubmit = async (e) => {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    try {
      // 📌 إرسال التعديلات بـ PUT
      await axios.put(`http://localhost:5000/api/customers/${id}`, formData);
      setMessage('✅ تم تعديل العميل بنجاح');
      
      // 📌 بعد 1.5 ثانية يرجع لقائمة العملاء
      setTimeout(() => navigate('/customers'), 1500);
    } catch (error) {
      console.error(error);
      setMessage('❌ حدث خطأ أثناء تعديل العميل');
    }
  };

  // 📌 لو البيانات لسه بتتحمل، نعرض رسالة تحميل
  if (loading) return <p>جارِ تحميل البيانات...</p>;

  return (
    <Container className="mt-5" style={{ maxWidth: '600px' }}>
      <h3 className="mb-4">✏ تعديل العميل</h3>

      {/* 📌 عرض رسالة النجاح أو الخطأ */}
      {message && <Alert variant={message.startsWith('✅') ? 'success' : 'danger'}>
        {message}
      </Alert>}

      {/* 📌 فورم تعديل بيانات العميل */}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="name" className="mb-3">
          <Form.Label>اسم العميل</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="phone" className="mb-3">
          <Form.Label>رقم الهاتف</Form.Label>
          <Form.Control
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="previous_balance" className="mb-3">
          <Form.Label>الرصيد السابق</Form.Label>
          <Form.Control
            type="number"
            name="previous_balance"
            value={formData.previous_balance}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="paid" className="mb-3">
          <Form.Label>المدفوع</Form.Label>
          <Form.Control
            type="number"
            name="paid"
            value={formData.paid}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          حفظ التعديلات
        </Button>
      </Form>
    </Container>
  );
}

export default EditCustomer;
