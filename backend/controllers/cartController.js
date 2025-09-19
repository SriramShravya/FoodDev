import userModel from "../models/useModel.js"

//add items to user cart
const addToCart = async (req, res) => {
    try {
        const userId = req.body.userId;
        const itemId = req.body.itemId;

        console.log("userId:", userId);
        console.log("itemId:", itemId);

        if (!userId || !itemId) {
            return res.status(400).json({ success: false, message: "Missing userId or itemId" });
        }

        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const cartData = userData.cartData || {};

        if (!cartData[itemId]) {
            cartData[itemId] = 1;
        } else {
            cartData[itemId] += 1;
        }

        await userModel.findByIdAndUpdate(userId, { cartData });
        res.json({ success: true, message: "Added to cart" });

    } catch (error) {
        console.error("addToCart ERROR:", error);
        res.status(500).json({ success: false, message: "ERROR", error: error.message });
    }
};


//remove items from user cart
const removeFromCart = async(req,res)=>{
    try{
        let userData=await userModel.findById(req.body.userId)
        let cartData=await userData.cartData;
        if(cartData[req.body.itemId]>0){
            cartData[req.body.itemId] -= 1;

        }
        await userModel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"remove from cart"})


    }catch(error){
        console.log(error)
        res.json({success:false,message:"error"})

    }

}

//fetch user cart data
const getCart=async (req,res)=>{
    try{
        let userData=await userModel.findById(req.body.userId)
        let cartData=await userData.cartData;
        res.json({success:true,cartData})

    }catch(error){
        console.log(error)
        res.json({success:false,message:"error"})

    }

}

export {addToCart,removeFromCart,getCart}