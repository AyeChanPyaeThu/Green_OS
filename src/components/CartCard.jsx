import React from "react";
import { useCart } from "../context/CartContext";

const CartCard = ({ cart }) => {
  const { increaseQty, decreaseQty } = useCart();
  return (
    <div className="border border-white rounded-xl bg-white text-green-800 mon-reg p-3 sm:p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-0">
      <div className="sm:col-span-2 sm:mr-3">
        <img src={cart.img} alt={cart.name} className="h-44 sm:h-40 w-full rounded-lg object-cover" />
      </div>
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:col-span-3 sm:px-3 lg:px-5">
        <div className="min-w-0 sm:flex-1 p-1 sm:p-3">
          <p className="mb-2 text-2xl sm:text-3xl mon-exbold">{cart.name}</p>
          <p className="text-green-500 text-base sm:text-xl">
            Price <span className="text-yellow-500">$ {cart.price}</span>{" "}
          </p>
        </div>
        <div className="sm:flex-1 text-center">
          <p className="mb-2 text-base sm:text-xl text-center">Quantity</p>
          <div className="flex gap-3 items-center text-2xl sm:text-3xl w-full justify-center">
            <button
              onClick={() => decreaseQty(cart.id)}
              className="bg-black hover:scale-105 cursor-pointer rounded-lg text-white px-2.5 py-0.5"
            >
              -
            </button>
            <span className="text-green-800">{cart.quantity}</span>
            <button
              onClick={() => increaseQty(cart.id)}
              className="bg-black hover:scale-105 cursor-pointer rounded-lg text-white px-2 py-0.5"
            >
              +
            </button>
          </div>
        </div>
        <div className="sm:flex-1 text-right">
          <p className="text-xl sm:text-3xl font-bold">
            $ {(cart.price * cart.quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
