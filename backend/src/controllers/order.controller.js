import orderModel from "../models/order.model.js";

export const createOrder = async (req, res) => {
    try{
        const userId = req.user._id;
        const  foods  = req.body;

        const order = await orderModel.create({ userId, foods });
        res.status(201).json({
            message: "Order created successfully",
            success: true,
            order,
        });
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const success = async (req, res) => {
    try{
        const { status, transaction_uuid } = JSON.parse(atob(req.query.data));
        const order = await orderModel.findById(transaction_uuid);
        if (!order) {
            return res.status(404).json({ message: "Order not found", success: false });
        }
        await orderModel.findByIdAndUpdate(transaction_uuid, { paymentStatus: status }, { new: true }, )
        res.redirect(`http://localhost:5173/payment/success?id=${transaction_uuid}`);
    } catch (error) {
        console.error("Error in success route:", error);
        res.status(500).json({ message: "Internal server error", success: false });
    }
}

export const getOrder = async (req, res) => {
    try {
        const id = req.params.id;
        const order = await orderModel.findById(id).populate("userId").populate("foods.foodId");
        if (!order) {
            return res.status(404).json({ message: "Order not found", success: false });
        }
        res.status(200).json({ message: "Order found", success: true, order });
    } catch (error) {
        console.error("Error fetching order:", error);
        res.status(500).json({ message: "Internal server error", success: false });
    }
}

export const getOrders = async (req, res) => {
    try {
        // FIX 1: Renamed 'users' to 'orders' so it matches the evaluations below
        const orders = await orderModel.find().populate("userId").populate("foods.foodId");

        // FIX 2: Added safe fallback check in case orders evaluates to null/undefined
        if (!orders || orders.length === 0) {
            return res.status(404).json({
                message: "No orders found",
                success: false
            });
        }

        res.status(200).json({
            message: "Orders fetched successfully",
            success: true,
            orders,
        });
    } catch (error) {
        // FIX 3: Wrapped inside a try/catch block to protect application stability
        console.error("Error fetching all orders:", error);
        res.status(500).json({ message: "Internal server error", success: false });
    }
}