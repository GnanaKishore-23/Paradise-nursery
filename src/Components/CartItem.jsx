import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../redux/CartSlice";

function CartItem() {

  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Shopping Cart</h1>

      {items.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <button onClick={() => dispatch(removeItem(item.id))}>
            Remove
          </button>
        </div>
      ))}

    </div>
  );
}

export default CartItem;