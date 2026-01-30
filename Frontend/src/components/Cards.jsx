import React from "react";
import { Link } from "react-router-dom";

function Cards({ item, hideBuyNow = false, quantity }) {
  return (
    <div className="mt-1 my-1 p-2">
      <div className="card w-full bg-purple-50 shadow-lg rounded-lg overflow-hidden flex flex-col justify-between h-[450px]">
        <figure className="h-3/5 flex items-center justify-center bg-gray-200 relative">
          <img
            src={item.image?.url}
            alt="book"
            className="max-h-full w-auto object-contain"
          />
          {quantity && quantity > 1 && (
            <div className="absolute top-2 right-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Qty: {quantity}
            </div>
          )}
        </figure>

        <div className="card-body flex flex-col justify-between h-2/5 p-4">
          <div>
            <h2 className="text-lg font-bold text-gray-800  truncate">
              {item.name}
            </h2>
            <p className="text-sm text-gray-600 truncate">
              {item.title}
            </p>
          </div>
          <div className="flex justify-between items-center mt-3">
            <span className="text-lg font-semibold text-purple-700">
              ₹{item.price}
            </span>
            {quantity && quantity > 1 && (
              <span className="text-sm text-gray-600">
                Total: ₹{item.price * quantity}
              </span>
            )}
          </div>

          {/* Hide "Buy Now" button if hideBuyNow is true */}
          {!hideBuyNow && (
            <div className="mt-4">
              <Link
                to={`/buy/${item._id}`}
                state={{ book: item }} 
                className="pb-1 pt-1 w-full block text-center py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-all"
              >
                Buy Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cards;
