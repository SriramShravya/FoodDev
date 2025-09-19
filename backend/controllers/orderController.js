import orderModel from "../models/orderModel.js";
import userModel from "../models/useModel.js";
//import stripe from "stripe"


//placing user order from forntend
const placeOrder = async (req, res) => {
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });

    await newOrder.save();

    // Clear the user's cart after placing the order
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

     // Mock redirect to "payment success" page
    const redirect_url = "http://localhost:5174/order-success"; 

    // Send success response
    res.status(201).json({ success: true, message: "Order placed successfully", order: newOrder,redirect_url});
  } catch (error) {
    console.error("placeOrder ERROR:", error);
    res.status(500).json({ success: false, message: "Failed to place order", error: error.message });
  }
};

//user order for frontend
const userOrders = async(req,res)=>{
    try{
        const orders = await orderModel.find({userId:req.body.userId})
        res.json({success:true,data:orders})
    }catch(error){
        console.log(error);
        res.json({success:false,message:'error'})
        
    }

}

//all the orders of all the users for admin panel
const listOrders = async(req,res)=>{
  try{
    const orders=await orderModel.find({});
    res.json({success:true,data:orders})

  }catch(error){
    console.log(error);
    res.json({success:false,message:"error"})
    

  }

}

//api for updating order status like delivered ,processing 
const updateStatus = async (req,res)=>{
  try{
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"sttus update"})

  }catch(error){
    console.log(error);
    res.json({success:false,message:"error"})
    

  }


}


export {placeOrder,userOrders,listOrders,updateStatus}