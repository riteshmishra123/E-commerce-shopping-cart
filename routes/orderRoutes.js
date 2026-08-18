const express=require("express")
const router=express.Router()
const {createOrder,getOrders,myOrders,updateOrderStatus,deleteOrder}=require("../controller/orderController")
const {protect}=require("../middleware/authMiddleware")
const {admin}=require("../middleware/adminMiddleware")

router.post("/",protect,createOrder)
router.get("/",protect,admin,getOrders)
router.get("/myorders",protect,myOrders)
router.put("/:id/status",protect,admin,updateOrderStatus)
router.delete("/:id",protect,admin,deleteOrder)




module.exports=router
