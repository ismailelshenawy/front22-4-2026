import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Form, Button, Container, Alert, Spinner } from 'react-bootstrap';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function AddProduct() {

  // ==========================
  // 1️⃣ حالة بيانات المنتج
  // ==========================
  const [formData, setFormData] = useState({
    name: '',
    quantity: 0,
    purchasePrice: 0,
    salePrice: 0,
    supplier: '',
  });

  // ==========================
  // 2️⃣ حالة الصور (مصفوفة)
  // ==========================
  const [imageFiles, setImageFiles] = useState([]);     // تخزين الملفات
  const [imagePreviews, setImagePreviews] = useState([]); // تخزين روابط العرض

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [saleEdited, setSaleEdited] = useState(false);

  // ==========================
  // 3️⃣ تنظيف روابط الصور عند تغييرها أو الخروج
  // ==========================
  useEffect(() => {
    return () => {
      for (let i = 0; i < imagePreviews.length; i++) {
        URL.revokeObjectURL(imagePreviews[i]);
      }
    };
  }, [imagePreviews]);

  // ==========================
  // 4️⃣ التعامل مع تغيير أي input
  // ==========================
  const handleChange = (e) => {
    const inputType = e.target.type;

    // -------- لو اختيار صور --------
    if (inputType === 'file') {

      const files = e.target.files;

      if (!files || files.length === 0) {
        setImageFiles([]);
        setImagePreviews([]);
        return;
      }

      // نحول FileList لمصفوفة
      let selectedFiles = [];
      for (let i = 0; i < files.length; i++) {
        selectedFiles.push(files[i]);
      }

      // نحذف الروابط القديمة من الذاكرة
      for (let i = 0; i < imagePreviews.length; i++) {
        URL.revokeObjectURL(imagePreviews[i]);
      }

      // نخزن الملفات
      setImageFiles(selectedFiles);

      // ننشئ روابط عرض جديدة
      let previewUrls = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        let url = URL.createObjectURL(selectedFiles[i]);
        previewUrls.push(url);
      }

      setImagePreviews(previewUrls);

      return;
    }

    // -------- باقي الحقول --------
    const name = e.target.name;
    let value = e.target.value;

    if (inputType === 'number') {
      value = value === '' ? '' : Number(value);
    }

    setFormData((prev) => {

      let updated = { ...prev, [name]: value };

      if (name === 'purchasePrice' && !saleEdited) {
        let p = Number(value) || 0;
        updated.salePrice = Number((p * 1.25).toFixed(2));
      }

      if (name === 'salePrice') {
        setSaleEdited(true);
      }

      return updated;
    });
  };

  // ==========================
  // 5️⃣ التحقق قبل الإرسال
  // ==========================
  const validateBeforeSend = () => {

    if (!formData.name.trim()) {
      setMessageType('danger');
      setMessage('اسم المنتج مطلوب');
      return false;
    }

    if (formData.salePrice < formData.purchasePrice) {
      setMessageType('danger');
      setMessage('سعر البيع أقل من سعر الشراء');
      return false;
    }

    return true;
  };

  // ==========================
  // 6️⃣ إرسال البيانات
  // ==========================
  const handleSubmit = async (e) => {

    e.preventDefault();
    setMessage('');

    if (!validateBeforeSend()) return;

    setLoading(true);

    try {

      const payload = new FormData();

      payload.append('name', formData.name);
      payload.append('quantity', formData.quantity);
      payload.append('purchasePrice', formData.purchasePrice);
      payload.append('salePrice', formData.salePrice);
      payload.append('supplier', formData.supplier);

      // إرسال كل صورة
      for (let i = 0; i < imageFiles.length; i++) {
        payload.append('images', imageFiles[i]);
      }

      await axios.post(`${API_BASE}/api/products`, payload);

      setMessageType('success');
      setMessage('تم إضافة المنتج بنجاح');

      // إعادة التهيئة
      setFormData({
        name: '',
        quantity: 0,
        purchasePrice: 0,
        salePrice: 0,
        supplier: '',
      });

      setImageFiles([]);
      setImagePreviews([]);
      setSaleEdited(false);

    } catch (err) {

      setMessageType('danger');
      setMessage('حدث خطأ أثناء الحفظ');

    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // 7️⃣ الواجهة
  // ==========================
  return (
    <Container className="mt-5" style={{ maxWidth: 720 }}>

      <h3>إضافة منتج جديد</h3>

      {message && (
        <Alert variant={messageType}>
          {message}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>اسم المنتج</Form.Label>
          <Form.Control
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>المورد</Form.Label>
          <Form.Control
            name="supplier"
            type="text"
            value={formData.supplier}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>الكمية</Form.Label>
          <Form.Control
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>سعر الشراء</Form.Label>
          <Form.Control
            name="purchasePrice"
            type="number"
            value={formData.purchasePrice}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>سعر البيع</Form.Label>
          <Form.Control
            name="salePrice"
            type="number"
            value={formData.salePrice}
            onChange={handleChange}
          />
        </Form.Group>

        {/* ===== رفع عدة صور ===== */}
        <Form.Group className="mb-3">
          <Form.Label>صور المنتج</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            multiple
            onChange={handleChange}
          />

          {/* عرض الصور */}
          <div className="mt-3 d-flex flex-wrap gap-2">
            {imagePreviews.map((url, index) => (
              <img
                key={index}
                src={url}
                alt="preview"
                style={{ width: 120, borderRadius: 8 }}
              />
            ))}
          </div>
        </Form.Group>

        <Button type="submit" disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : 'حفظ المنتج'}
        </Button>

      </Form>
    </Container>
  );
}