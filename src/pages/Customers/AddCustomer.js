import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Container, Alert } from 'react-bootstrap';

function AddCustomer() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    previous_balance: 0,
    paid: 0,
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:5000/api/customers', formData); // غيّر الرابط حسب السيرفر بتاعك
      setMessage('✅ تم إضافة العميل بنجاح');
      setFormData({ name: '', phone: '', previous_balance: 0, paid: 0 });
    } catch (error) {
      console.error(error);
      setMessage('❌ حصل خطأ أثناء الإضافة');
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '600px' }}>
      <h3 className="mb-4">➕ إضافة عميل جديد</h3>

      {message && <Alert variant="info">{message}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="name" className="mb-3">
          <Form.Label>اسم العميل</Form.Label>
          <Form.Control
            type="text"
            placeholder="أدخل اسم العميل"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="phone" className="mb-3">
          <Form.Label>رقم الهاتف</Form.Label>
          <Form.Control
            type="text"
            placeholder="أدخل رقم الهاتف"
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
          حفظ العميل
        </Button>
      </Form>
    </Container>
  );
}

export default AddCustomer;
