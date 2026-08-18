const Order=require("../model/Order")
const sendEmail=require("../utils/sendEmail")


const createOrder=async(req,res)=>{
    try {   
        const {items,totalAmount,address,paymentId}=req.body
        if(!items || items.length===0 || !totalAmount || !address || !paymentId){
            return res.status(400).json({message:'No order items'})
        }
        const order=await Order.create({
            user:req.user._id,
            items,
            totalAmount,
            address,
            paymentId
        })
        
        await sendEmail({
            to:req.user.email,
            subject:'Order Confirmation',
            text:`Your order has been placed successfully. Order ID: ${order._id}`
        })
        res.status(201).json(order)
    } catch (error) {
        res.status(500).json({message:'Server error'})
    }
}

const myOrders=async(req,res)=>{
    try {
        const orders=await Order.find({user:req.user._id}).populate('items.productId','name price') 
        res.json(orders)
    }
    catch (error) {
        res.status(500).json({message:'Server error'})
    }

}


const getOrders=async(req,res)=>{
    try {
        const orders=await Order.find({}).populate('user','id name')
        res.json(orders)
    }
    catch (error) {
        res.status(500).json({message:'Server error'})
    }

}

const updateOrderStatus=async(req,res)=>{
   try{
    const {status}=req.body
    const order=await Order.findById(req.params.id)
    if(order){
        order.status=status
        await order.save()
        res.json({message:'Order status updated successfully',order})
    }
    else{
        res.status(404).json({message:'Order not found'})
    }

   }
   catch(error){
    res.status(500).json({message:'Server error'})
   }
}



const deleteOrder=async(req,res)=>{
    try {
        const order=await Order.findById(req.params.id)
        if(order){
            await order.remove()
            res.json({message:'Order deleted successfully'})
        }
        else{
            res.status(404).json({message:'Order not found'})
        }
    } catch (error) {
        res.status(500).json({message:'Server error'})
    }
}

module.exports={createOrder,myOrders,getOrders,updateOrderStatus,deleteOrder}
