import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProductList.scss";
import noImage from "../../../assets/images/no-image.png";

function ProductList() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [showCostFor, setShowCostFor] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");


function handleDelete(productId) {

  const confirmDelete = window.confirm("هل أنت متأكد من حذف المنتج؟");

  if (!confirmDelete) return;

  axios
    .delete(`http://localhost:5000/api/products/${productId}`)
    .then(function () {

      // نحذف من الواجهة مباشرة
      const updatedProducts = products.filter(function (p) {
        return p._id !== productId;
      });

      setProducts(updatedProducts);

    })
    .catch(function (err) {
      console.error(err);
      alert("حدث خطأ أثناء الحذف");
    });

}
/*
========================================
دالة بناء رابط الصورة
========================================
*/

// function getImageUrl(img) {

//   if (!img) return noImage;

//   if (img.url.startsWith("http")) {
//     return img.url;
//   }

//   return "http://localhost:5000/" + img.url;
// }

// للتجربة 
function getImageUrl(img) {
  if (!img) return noImage;

  if (typeof img === "string") {
    if (img.startsWith("/")) {
      return "http://localhost:5000" + img;
    } else {
      return "http://localhost:5000/" + img;
    }
  }

  if (img.url && img.url.startsWith("http")) {
    return img.url;
  }

  if (img.url.startsWith("/")) {
    return "http://localhost:5000" + img.url;
  } else {
    return "http://localhost:5000/" + img.url;
  }
}



/*
========================================
إظهار وإخفاء سعر الشراء
========================================
*/

function toggleShowCost(id) {

  if (showCostFor === id) {
    setShowCostFor(null);
  } else {
    setShowCostFor(id);
  }

}



/*
========================================
جلب المنتجات من السيرفر
========================================
*/

useEffect(function () {

  setError("");

  axios
    .get("http://localhost:5000/api/products")
    .then(function (response) {

      var data = response.data;

      if (Array.isArray(data)) {
        setProducts(data);
        return;
      }

      if (data && Array.isArray(data.data.products)) {
        setProducts(data.data.products);
        return;
      }

      setError("شكل الاستجابة من السيرفر غير متوقع");
      console.error(data);

    })
    .catch(function (err) {

      setError("حدث خطأ أثناء تحميل المنتجات");
      console.error(err);

    });

}, []);



/*
========================================
فلترة البحث
========================================
*/

const filteredProducts = products.filter((product) =>
  product.name?.toLowerCase().includes(searchTerm.toLowerCase())
);




/*
========================================
واجهة المستخدم
========================================
*/

return (

<div className="container mt-4 products-page" dir="rtl">

<h2 className="mb-3 text-center">قائمة المنتجات</h2>


{/* مربع البحث */}

<div className="mb-3">

<input
type="text"
className="form-control"
placeholder="🔍 ابحث عن منتج بالاسم..."
value={searchTerm}
onChange={(e)=>setSearchTerm(e.target.value)}
/>

</div>



{error !== "" ?

<div className="alert alert-danger">
{error}
</div>

: null}




<div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">


{filteredProducts.length === 0 && error === "" ?

<div className="col-12">
<div className="alert alert-info">
لا توجد منتجات مطابقة للبحث
</div>
</div>

: null}



{filteredProducts.map(function(product){

var keyId = product._id || product.id;


return(

<div className="col" key={keyId}>

<div className="card product-card h-100">



{/* =========================================
     Slider الصور
========================================= */}

<div
id={"carousel-"+keyId}
className="carousel slide"
data-bs-ride="carousel"
>

<div className="carousel-inner">


{product.images && product.images.length > 0 ?

product.images.map(function(img,index){

return(

<div
key={img._id || index}
className={index===0 ? "carousel-item active":"carousel-item"}
>

<img
src={getImageUrl(img)}
className="d-block w-100 product-img"
alt={product.name}
onError={(e)=>{
e.target.onerror=null;
e.target.src=noImage;
}}
/>

</div>

)

})

:

<div className="carousel-item active">

<img
src={noImage}
className="d-block w-100 product-img"
alt="no image"
/>

</div>

}



</div>



{/* زر السابق */}

<button
className="carousel-control-prev"
type="button"
data-bs-target={"#carousel-"+keyId}
data-bs-slide="prev"
>

<span className="carousel-control-prev-icon"></span>

</button>



{/* زر التالي */}

<button
className="carousel-control-next"
type="button"
data-bs-target={"#carousel-"+keyId}
data-bs-slide="next"
>

<span className="carousel-control-next-icon"></span>

</button>

</div>



{/* =========================================
جسم الكارت
========================================= */}

<div className="card-body d-flex flex-column">


<h5 className="card-title product-name">
{product.name}
</h5>


<p className="mb-1 text-muted small">
المورد: {product.supplier ? product.supplier : "—"}
</p>



<p className="product-price mb-2">
سعر البيع:
<span className="fw-bold">
{product.salePrice} ج.م
</span>
</p>



<div className="mt-auto d-flex align-items-center justify-content-between">


<button
className="btn btn-sm btn-outline-primary"
onClick={()=>toggleShowCost(product._id)}
>

{showCostFor === product._id ?
"إخفاء سعر الشراء"
:
"عرض سعر الشراء"
}

</button>



<div>

<button className="btn btn-sm btn-outline-secondary me-1">
تفاصيل
</button>

<button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(product._id)}>
حذف
</button>

<button
className="btn btn-sm btn-outline-success"
onClick={()=>navigate(`/edit-product/${product._id}`)}
>
تعديل
</button>

</div>

</div>



{showCostFor === product._id ?

<div className="mt-2 alert alert-light p-2">

سعر الشراء:
<span className="fw-semibold">
{product.purchasePrice} ج.م
</span>

</div>

: null}



</div>

</div>

</div>

)

})}

</div>

</div>

);

}

export default ProductList;