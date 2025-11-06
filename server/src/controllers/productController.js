const Product = require("../model/Product")
const cloudinary = require('cloudinary').v2
const fs=require('fs')
// getProductController 
const getProductController=async(req,res)=>{
    try {
      const allProduct = await Product.find();
      if (!allProduct) {
        return res.status(404).json({message:'Product not found!'})
      }
      return res.status(200).json(allProduct)
    } catch (error) {
      return res.status(500).json({ message: "Internal server error", error });
    }
}

// createProductController
 // Configuration
    cloudinary.config({ 
        cloud_name: 'dwjtuk5wr', 
        api_key: '596796834932469', 
        api_secret: 'w3rPiEZ1uAY5ZNJTAQJh8-A80sg' // Click 'View API Keys' above to copy your API secret
    });

const createProductController = async (req, res) => {
    try {
        const { title, price, description } = req.body;

        // Check text fields
        if (!title || !price || !description) {
            return res.status(400).json({ message: 'All fields are required!' });
        }

        // Check file upload
        if (!req.file) {
            return res.status(400).json({ message: 'Product image is required!' });
        }

        const filePath = req.file.path;

        // Upload image to Cloudinary
        const uploadResult = await cloudinary.uploader.upload(filePath, {
            public_id: `${Date.now()}`
        });

        const product = new Product({
            title,
            description,
            price,
            image: uploadResult.secure_url,
        });

        await product.save();

        fs.unlink(filePath, (err) => {
            if (err) console.log("File delete error:", err);
        });

        return res.status(201).json({ message: 'Product added successfully!' });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error', error });
    }
};
// updateProduct Controller
const updateProductController=async(req,res)=>{
    const filePath = req.file.path
    try {
        const {title,price,description}=req.body
        const {id}=req.params
        const exitProduct = await Product.findById({_id:id})
        if(!exitProduct){
            return res.status(404).json({message:'Product not found!'})
        }
        if(title){
            exitProduct.title = title
        }
        if(price){
            exitProduct.price = price
        }
        if(description){
            exitProduct.description = description
        }
       if(filePath){
        // Upload an image
     
        const uploadResult = await cloudinary.uploader
       .upload(
           filePath, {
               public_id: Date.now(),
           }
       )
        exitProduct.image = uploadResult.url
       }
       fs.unlinkSync(filePath)
        return res.status(200).json({message:'product updated successfully'})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:'Internal server error',error})
    }
}

// DeleteProduct Controller
const DeleteProductController = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found!' });
        }

        await Product.findByIdAndDelete(id);

        return res.status(200).json({ message: "Product deleted successfully!" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error!' });
    }
};
module.exports={
    createProductController,
    updateProductController,
    DeleteProductController,
    getProductController
}