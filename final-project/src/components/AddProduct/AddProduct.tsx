import React, { FC } from 'react';
import './AddProduct.scss';
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import { ProductModel } from '../../models/ProductModel';
import * as yup from 'yup';
import { PostProduct } from '../../services/ProductService';
import { addProduct } from '../../redux/slices/productSlice';
import { useNavigate } from 'react-router-dom';
import { setMessage } from '../../redux/slices/messageSlice';

interface AddProductProps { }

const AddProduct: FC<AddProductProps> = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAdd = async () => {
    try {
      const postProductResponse = await PostProduct(
        newProductForm.values.name,
        newProductForm.values.description,
        newProductForm.values.price,
        newProductForm.values.image,
        newProductForm.values.category,
        0
      );
      if (postProductResponse != null) {
        console.log(' שנוצר למוצר החדש:', postProductResponse);
        dispatch(addProduct(postProductResponse));
        dispatch(setMessage({ type: 'success', text: 'המוצר נוסף לתפריט' }));
        navigate('/navBar/productList');
      } else {
        alert('אחד מהשדות שהזנת שגויים');
      }
    } catch (error) {
      console.error("שגיאה בהוספת המוצר:", error);
    }
  };

  const newProductForm = useFormik({
    initialValues: new ProductModel(),
    onSubmit: handleAdd,
    validationSchema: yup.object().shape({
      name: yup.string().required("יש להזין שם מוצר"),
      description: yup.string().required("יש להזין תיאור מוצר"),
      price: yup.number().required("יש להזין צחיר מוצר").moreThan(0, "מחיר המוצר צריך להיות גבוה מ-0"),
      image: yup.string().required("יש להזין קישור לתמונה"),
      category: yup.string().oneOf(["מאפים", "מיוחדים", "קינוחים", "סלטים", "שתיה"], "יש להזין קטגוריה תקפה").required("יש להזים קטגוריית מוצר"),
    })
  });

  return <div className="AddProduct">
    <form onSubmit={newProductForm.handleSubmit} className="product-form">

      <div className="input-group">
        <label htmlFor="name">שם המוצר</label>
        <input
          id="name"
          name="name"
          type="text"
          className="form-input"
          onChange={newProductForm.handleChange}
          value={newProductForm.values.name}
        />
        {newProductForm.errors.name && <small className="text-danger">{newProductForm.errors.name}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="description">תיאור המוצר</label>
        <input
          id="description"
          name="description"
          type="text"
          className="form-input"
          onChange={newProductForm.handleChange}
          value={newProductForm.values.description}
        />
        {newProductForm.errors.description && <small className="text-danger">{newProductForm.errors.description}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="price">מחיר המוצר</label>
        <input
          id="price"
          name="price"
          type="number"
          className="form-input"
          onChange={newProductForm.handleChange}
          value={newProductForm.values.price}
        />
        {newProductForm.errors.price && <small className="text-danger">{newProductForm.errors.price}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="image">קישור לתמונה</label>
        <input
          id="image"
          name="image"
          type="text"
          className="form-input"
          onChange={newProductForm.handleChange}
          value={newProductForm.values.image}
        />
        {newProductForm.errors.image && <small className="text-danger">{newProductForm.errors.image}</small>}
      </div>

      <div className="input-group">
        <label htmlFor="category">קטגוריה</label>
        <input
          id="category"
          name="category"
          type="text"
          className="form-input"
          onChange={newProductForm.handleChange}
          value={newProductForm.values.category}
        />
        {newProductForm.errors.category && <small className="text-danger">{newProductForm.errors.category}</small>}
      </div>

      <button type="submit" className="submit-button">הוסף מוצר</button>
    </form>
  </div>

}

export default AddProduct;



