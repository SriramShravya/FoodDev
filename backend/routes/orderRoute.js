import express from "express"
import authMiddleware from "../middleware/auth.js"
import { listOrders, placeOrder, updateStatus, userOrders } from "../controllers/orderController.js"

const orderRouter = express.Router();

//endpoints are
orderRouter.post("/place",authMiddleware,placeOrder);
orderRouter.post("/user-orders",authMiddleware,userOrders)
//for verification of payment we can create post
orderRouter.get("/list",listOrders)
orderRouter.post("/status",updateStatus)


export default orderRouter;