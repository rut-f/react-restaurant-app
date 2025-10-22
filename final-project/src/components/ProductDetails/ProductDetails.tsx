import React, { FC, useEffect, useState } from 'react';
import './ProductDetails.scss';
import { GetProductById } from '../../services/ProductService';
import { ProductModel } from '../../models/ProductModel';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import { DeleteReview, GetReviewsByProductId, PostReview } from '../../services/ReviewService';
import { ReviewModel } from '../../models/ReviewModel';
import { setMessage } from '../../redux/slices/messageSlice';
import { addReview, deleteReview, setReviews } from '../../redux/slices/reviewSlice';

interface ProductProps { }

const ProductDetails: FC<ProductProps> = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user.userDetails);
  const [productDetails, setProductDetails] = useState<null | ProductModel>(null)
  const [addReviewInput, setAddReviewInput] = useState<boolean>(false)
  const reviewsData = useSelector((state: any) => state.review);
  const [reviewValue, setReviewValue] = useState('');
  const paramsUrl = useParams();
  const productId = Number(paramsUrl.id);

  useEffect(() => {
    const productAsync = async () => {
      const productData = await GetProductById(productId);
      setProductDetails(productData);
      const reviews = await GetReviewsByProductId(productId);
      dispatch(setReviews(reviews.map(r => ({
        ...r,
        id: Number(r.id),
        productId: Number(r.productId),
        userId: Number(r.userId)
      }))));
    };
    productAsync();
  }, [productId]);


  const handleAddToCart = () => {
    if (productDetails) {
      dispatch(addToCart(productDetails));
      dispatch(setMessage({ type: 'success', text: 'המנה נוספה להזמנה שלך' }));
      setTimeout(() => navigate('/navBar/shoppingCart'), 1500);
    }
  };

  const handleRemoveReview = async (review: ReviewModel) => {
    console.log('review.userId:', review.userId, 'user.id:', user.id);
    if (Number(review.userId) === Number(user.id)) {
      const serverDelete = await DeleteReview(Number(review.id))
      console.log(serverDelete)
      if (serverDelete) {
        dispatch(deleteReview(review.id));
        dispatch(setMessage({ type: 'success', text: 'התגובה נמחקה בהצלחה' }));
      }
    }
    else { dispatch(setMessage({ type: 'error', text: 'לא ניתן למחוק תגובה שנכתבה ע"י משתמש אחר' })); }
  };

  const handleAddButton = () => {
    setAddReviewInput(true)
  };

  const handleAddReview = async (reviewValue: string) => {
    if (reviewValue != '') {
      const newReview = await PostReview(Number(user.id), Number(productId), reviewValue)
      dispatch(addReview(newReview))
      setReviewValue('');
      setAddReviewInput(false);
      dispatch(setMessage({ type: 'success', text: 'התגובה נוספה בהצלחה' }));
    }
    else {
      dispatch(setMessage({ type: 'error', text: 'הכנס ערך לתגובה' }));
    }
  };

  return (
    <div className="ProductDetails">
      <div className="product-container">
        <img className="product-image" src={productDetails?.image} alt="תמונה של המוצר" />

        <div className="product-info">
          <h1 className="product-name">{productDetails?.name}</h1>

          <p className="product-description">
            {productDetails?.description}
          </p>

          <p className="product-details-text">
            המוצר הנפלא שלנו מקטגוריית <strong>ה{productDetails?.category}</strong>, מוצע במחיר של
            <strong> {productDetails?.price} ₪</strong><br></br>
            עד כה נרכש <strong>{productDetails?.purchaseCount}</strong> פעמים!
          </p>

          <div className='reviews-container'>
            <p>ביקורות⭐⭐⭐</p>
            {Array.isArray(reviewsData) && reviewsData.length > 0 ? (
              reviewsData.filter(r => r.productId === Number(productId)).map((review) => (
                <div key={review.id} className="review-card">
                  <small className="product-title">⭐{review.content}    </small>
                  <button className="delete-review-button" onClick={() => { handleRemoveReview(review) }}>
                    למחיקת הביקורת
                  </button>
                </div>
              ))
            ) : (
              <small>עדיין אין ביקורות על מוצר זה</small>
            )
            }

            {user && !user.isAdmin && (<button className="add-review-button" onClick={handleAddButton}>להוספת תגובה</button>)}

            {addReviewInput ? <div className='add-review-container'>
              <input
                type="text"
                value={reviewValue}
                onChange={(e) => setReviewValue(e.target.value)}
                placeholder="הכנס תגובה"
              />
              <button onClick={() => handleAddReview(reviewValue)}>הוסף</button>

            </div> : ''}
          </div>
          <button className="add-to-cart-button" onClick={() => { handleAddToCart() }}>הוספה להזמנה</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails;


