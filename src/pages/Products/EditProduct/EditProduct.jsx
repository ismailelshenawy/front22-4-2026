// =======================
// استيراد React و Hooks
// =======================
import React, { useEffect, useState } from "react";

// axios للتعامل مع API
import axios from "axios";

// استيراد أدوات الراوتر
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {

  // =======================
  // 1) جلب id من الرابط
  // =======================
  const params = useParams();
  const productId = params.id;

  // =======================
  // 2) إعداد navigate
  // =======================
  const navigate = useNavigate();

  // =======================
  // 3) بيانات المنتج
  // =======================
  const [product, setProduct] = useState({
    name: "",
    quantity: "",
    purchasePrice: "",
    salePrice: "",
    supplier: "",
    images: []
  });

  // =======================
  // 4) الصور الجديدة
  // =======================
  const [newImages, setNewImages] = useState([]);

  // =======================
  // 5) جلب بيانات المنتج
  // =======================
  useEffect(function () {

    async function fetchProductFromServer() {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/products/" + productId
        );

        const productData = response.data.data;

        setProduct({
          name: productData.name || "",
          quantity: productData.quantity || "",
          purchasePrice: productData.purchasePrice || "",
          salePrice: productData.salePrice || "",
          supplier: productData.supplier || "",
          images: productData.images || []
        });

      } catch (error) {

        console.error("Error loading product:", error);

      }

    }

    fetchProductFromServer();

  }, [productId]);

  // =======================
  // 6) تعديل الحقول
  // =======================
  function handleChange(event) {

    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setProduct(function (previousProduct) {

      return {
        name: fieldName === "name" ? fieldValue : previousProduct.name,
        quantity: fieldName === "quantity" ? fieldValue : previousProduct.quantity,
        purchasePrice:
          fieldName === "purchasePrice"
            ? fieldValue
            : previousProduct.purchasePrice,
        salePrice:
          fieldName === "salePrice"
            ? fieldValue
            : previousProduct.salePrice,
        supplier:
          fieldName === "supplier"
            ? fieldValue
            : previousProduct.supplier,
        images: previousProduct.images
      };

    });

  }

  // =======================
  // 7) اختيار صور جديدة
  // =======================
  function handleImageChange(event) {

    if (event.target.files && event.target.files.length > 0) {

      setNewImages(event.target.files);

    }

  }

  // =======================
  // 8) إرسال التعديل
  // =======================
  async function handleSubmit(event) {

    event.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("quantity", product.quantity);
      formData.append("purchasePrice", product.purchasePrice);
      formData.append("salePrice", product.salePrice);
      formData.append("supplier", product.supplier);

      // إضافة الصور الجديدة
      if (newImages.length > 0) {

        for (let index = 0; index < newImages.length; index++) {

          const file = newImages[index];

          formData.append("images", file);

        }

      }

      await axios.put(
        "http://localhost:5000/api/products/" + productId,
        formData
      );

      alert("تم تعديل المنتج بنجاح");

      navigate("/products");

    } catch (error) {

      console.error("Update error:", error);

      alert("حدث خطأ أثناء التعديل");

    }

  }

  // =======================
  // 9) واجهة الصفحة
  // =======================
  return (

    <div className="container mt-5">

      <h2 className="mb-4">تعديل المنتج</h2>

      {/* =======================
          عرض الصور القديمة
      ======================= */}

      {product.images.length > 0 && (

        <div className="mb-4">

          <h5>الصور الحالية</h5>

          <div className="d-flex flex-wrap gap-3">

            {product.images.map(function (imageObject, index) {

              return (

                <img
                  key={index}
                  src={
                    "http://localhost:5000/uploads/Img_product/" +
                    imageObject.filename
                  }
                  alt="product"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    padding: "4px"
                  }}
                />

              );

            })}

          </div>

        </div>

      )}

      {/* =======================
          الفورم
      ======================= */}

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label className="form-label">
            اسم المنتج
          </label>

          <input
            type="text"
            name="name"
            className="form-control"
            value={product.name}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            الكمية
          </label>

          <input
            type="number"
            name="quantity"
            className="form-control"
            value={product.quantity}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            سعر الشراء
          </label>

          <input
            type="number"
            name="purchasePrice"
            className="form-control"
            value={product.purchasePrice}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            سعر البيع
          </label>

          <input
            type="number"
            name="salePrice"
            className="form-control"
            value={product.salePrice}
            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <label className="form-label">
            المورد
          </label>

          <input
            type="text"
            name="supplier"
            className="form-control"
            value={product.supplier}
            onChange={handleChange}
          />

        </div>

        {/* اختيار صور جديدة */}

        <div className="mb-3">

          <label className="form-label">
            اختيار صور جديدة
          </label>

          <input
            type="file"
            className="form-control"
            multiple
            onChange={handleImageChange}
          />

        </div>

        <button
          type="submit"
          className="btn btn-success"
        >
          حفظ التعديلات
        </button>

      </form>

    </div>

  );

}

export default EditProduct;