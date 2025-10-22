import React, { useEffect, useState, useMemo } from 'react';
import './ProductList.scss';
import { ProductModel } from '../../models/ProductModel';
import { useNavigate } from 'react-router-dom';
import { DeleteProductById, GetFilteredProducts } from '../../services/ProductService';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, removeProduct } from '../../redux/slices/productSlice';
import { setMessage } from '../../redux/slices/messageSlice';
import { removeFromCart } from '../../redux/slices/cartSlice';

const categories = ['מאפים', 'סלטים', 'שתיה', 'קינוחים', 'מיוחדים'];

const ProductList = () => {
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showPriceFilter, setShowPriceFilter] = useState(false);
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user.userDetails);
  const productList = useSelector((state: any) => state.product);


  useEffect(() => {
    GetFilteredProducts()
      .then(res => dispatch(setProducts(res.data)))
      .catch(err => console.error("שגיאה בטעינת מוצרים:", err));
  }, []);

  const sortedProducts = useMemo(() => {
    return [...productList].sort((a, b) => a.name.localeCompare(b.name));
  }, [productList]);


  const clearFilter = () => {
    const noFilter = selectedCategory === '' && minPrice === '' && maxPrice === '';
    if (noFilter) return;

    setShowFilterMenu(false);
    setMinPrice('');
    setMaxPrice('');
    setSelectedCategory('');
    dispatch(setProducts([]));
    GetFilteredProducts()
      .then(res => dispatch(setProducts(res.data)))
      .catch(err => console.error("שגיאה באיפוס סינון:", err));
  };

  const handleFilterSubmit = () => {
    setShowFilterMenu(false);
    GetFilteredProducts(selectedCategory, minPrice, maxPrice)
      .then(res => {
        console.log('תוצאה מהשרת:', res.data);
        dispatch(setProducts(res.data));
        setVisibleCount(20);
      })
      .catch(err => console.error("שגיאה בסינון מוצרים:", err));
  };

  const handleRemoveProduct = async (product: ProductModel) => {
    const wasDeleted = await DeleteProductById(product.id);
    if (wasDeleted) {
      dispatch(removeProduct(product.id));
      dispatch(removeFromCart(product));
      dispatch(setMessage({ type: 'success', text: 'המוצר נמחק מהתפריט' }));
    } else {
      dispatch(setMessage({ type: 'error', text: 'שגיאה במחיקת המוצר' }));
    }
  };

  return (
    <div className="product-list-wrapper">
      <div className="filter-wrapper">
        <button className="filter-button" onClick={clearFilter}>נקה סינון</button>
        <button
          className="filter-button"
          onClick={() => {
            setShowFilterMenu(p => {
              const open = !p;
              if (open) {
                setShowCategoryFilter(false);
                setShowPriceFilter(false);
              }
              return open;
            });
          }}
        >
          סינון
        </button>

        {showFilterMenu && (
          <div className="filter-menu">
            <button onClick={() => setShowPriceFilter(p => !p)}>סינון לפי מחיר</button>
            <button onClick={() => setShowCategoryFilter(p => !p)}>סינון לפי קטגוריה</button>

            {showPriceFilter && (
              <div className="price-filter">
                <input
                  type="number"
                  placeholder="מחיר מינימלי"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="מחיר מקסימלי"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                />
              </div>
            )}

            {showCategoryFilter && (
              <div className="category-filter">
                {categories.map(cat => (
                  <label key={cat}>
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            )}

            <button onClick={handleFilterSubmit} className="submit-filter">סנן</button>
          </div>
        )}
      </div>

      <div className="product-list-container">
        {sortedProducts.slice(0, visibleCount).map((product: ProductModel) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <h3 className="product-title">{product.name}</h3>
            <div className="product-price">{product.price.toFixed(2)} ₪</div>
            <button
              className="product-button"
              onClick={() => navigate(`/navBar/productDetails/${product.id}`)}>
              לפירוט והזמנת המנה
            </button>
            {user?.isAdmin && (
              <button
                className="product-small-button"
                onClick={() => handleRemoveProduct(product)}>
                מחיקת מוצר
              </button>
            )}
          </div>
        ))}
      </div>

      {visibleCount < sortedProducts.length && (
        <div className="load-more-wrapper">
          <button className="load-more-button" onClick={() => setVisibleCount(prev => prev + 10)}>
            טען עוד מוצרים
          </button>
        </div>
      )}

      {visibleCount >= sortedProducts.length && sortedProducts.length > 0 && (
        <div className="no-more-products-message">
          <p>--הגעת לסוף הרשימה--</p>
        </div>
      )}
    </div>

  );
};

export default ProductList;
