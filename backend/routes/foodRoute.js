import express from "express"
import { addFood, listFood, removeFood } from "../controllers/foodController.js"
import multer from "multer"

const foodRouter = express.Router()

// ✅ Debugging route
foodRouter.get("/test", (req, res) => {
  res.send("✅ Food routes are working")
})

// image storage engine
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}-${file.originalname}`)
  }
})

const upload = multer({ storage: storage })

// actual add food API
foodRouter.post("/add", upload.single("image"), (req, res, next) => {
  console.log("📥 /api/food/add route hit!");
  next();
}, addFood);
foodRouter.get("/list",listFood)
foodRouter.post("/remove",removeFood)

export default foodRouter
