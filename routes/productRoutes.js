const express=require("express")
const router=express.Router()
const {createProduct,getProducts,getProductById,updateProducts,deleteProducts}=require("../controller/productController")
const {protect}=require("../middleware/authMiddleware")
const {admin}=require("../middleware/adminMiddleware")
const multer=require("multer")
const upload=multer({dest:"uploads/"})


router.post("/create-product",protect,admin,upload.single("image"),createProduct)
router.get("/",getProducts)
router.get("/:id",getProductById)
router.put("/:id",protect,admin,upload.single("image"),updateProducts)
router.delete("/:id",protect,admin,upload.single("image"),deleteProducts)





module.exports=router
