import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useNavigate } from "react-router";
import { getOrder } from "../../services/order.services";

const Success = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("id");

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    enabled: !!orderId,
  });

  const order = data?.order;

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-xl font-semibold animate-pulse">
          Loading...
        </h1>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-red-600">
            Error
          </h1>
          <p className="mt-2 text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8">

        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-green-600 mt-5">
          Payment Successful
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Thank you! Your order has been placed successfully.
        </p>

        {/* Order Details */}
        <div className="mt-8 border rounded-xl p-5 bg-gray-50 space-y-4">

          <div className="flex justify-between">
            <span className="font-medium text-gray-600">Order ID</span>
            <span className="font-semibold text-sm">{order?._id}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-600">
              Payment Status
            </span>

            <span
              className={`font-bold ${
                order?.paymentStatus === "SUCCESS"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {order?.paymentStatus}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-600">
              Total Items
            </span>

            <span className="font-semibold">
              {order?.foods?.length}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium text-gray-600">
              Ordered On
            </span>

            <span className="font-semibold text-sm">
              {new Date(order?.createdAt).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Ordered Foods */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-3">
            Ordered Items
          </h2>

          <div className="space-y-3">
            {order?.foods?.map((item) => (
              <div
                key={item._id}
                className="flex justify-between bg-gray-100 rounded-lg p-3"
              >
                <span>Food ID</span>

                <div className="text-right">
                  <p className="text-sm break-all">
                    {item.foodId}
                  </p>
                  <p className="text-green-600 font-medium">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Back to Home
        </button>

      </div>
    </div>
  );
};

export default Success;