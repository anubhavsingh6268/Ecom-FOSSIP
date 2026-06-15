import "./ProductCard.css";
import { useNavigate } from "react-router-dom";
import heart from "../Assets/heart.png";
import redHeart from "../Assets/red-heart.png";
import { useShop } from "../context/useShop";
import { getProductImageUrl } from "../../utils/productImage";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { wishlistItems, addToWishlist, removeFromWishlist } = useShop();

  const productId = product?._id || product?.id;

  const handleClick = () => {
    navigate(`/product/${productId}`);
  };

  const isWishlisted = wishlistItems.some(
    (item) => item.product?._id === productId,
  );

  const handleHeartClick = (e) => {
    e.stopPropagation();

    if (isWishlisted) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  return (
    <article className="product-card" onClick={handleClick}>
      {/* IMAGE SECTION */}
      <div className="image-wrap">
        <img
          src={isWishlisted ? redHeart : heart}
          alt="wishlist"
          className="heart"
          onClick={handleHeartClick}
        />

        <img
          src={getProductImageUrl(product, "/placeholder.png")}
          alt={product.name}
          className="image"
        />

        {product.age && <span className="age-badge">{product.age}</span>}
      </div>

      {/* DETAILS */}
      <div className="product-details">
        <h3>{product.brand || "Brand"}</h3>

        <p className="product-name">{product.name}</p>

        <div className="price">
          <strong>Rs. {product.price}</strong>

          {product.discountedPrice && (
            <span className="old-price">Rs. {product.discountedPrice}</span>
          )}
        </div>

        <span className="rating">
          {product.averageRating || product.rating || 0}
          <span className="rating-star">★</span>
        </span>
      </div>
    </article>
  );
}

export default ProductCard;
