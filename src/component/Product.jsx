import { useParams } from "react-router-dom";
import Shimmerui from "./Shimmerui"
import useProductinfo from "./useProductinfo";

const Product = () => {

  const { pid } = useParams();
  const productinfo = useProductinfo(pid);

  return productinfo === null ? <Shimmerui /> :

    (
      <div className="product">
        <div className="produtimage">
          <img className="productimage" src={productinfo.image}></img>
        </div>
        <div className="productdetails">
          <p>Product Details</p>
          <p>Name : {productinfo.title}</p>
          <p>Brand : {productinfo.brand}</p>
          <p>Stock : {productinfo.stock}</p>
          <p>Rating : {productinfo.rating}</p>
          <p>Price : {productinfo.price}</p>
          <p>category : {productinfo.category}</p>
          <p>About Product : {productinfo.description}</p>
        </div>
      </div>
    )
}
export default Product;