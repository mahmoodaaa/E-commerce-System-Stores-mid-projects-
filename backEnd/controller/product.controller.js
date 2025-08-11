//product.controller.js
import Product  from "../models/product.model.js";
import redis from "../lib/redis.js";
import cloudinary from "../lib/cloudinary.js";



  export const createProduct = async (req, res) => {
      try {
        const { name, description, price, image, category, isFeatured } = req.body;
        
        if (!name || !description || !price || !category) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        let cloudinaryResponse = null;

        if(image){
            try {
                cloudinaryResponse = await cloudinary.uploader.upload(image,{folder: "products"});
            } catch (error) {
                console.log("Error in uploading image to cloudinary", error.message);
                return res.status(500).json({ message: "Error in uploading image to cloudinary", error: error.message });
            }
        }

     const product = await Product.create({
        name,
        description,
        price,
		image: cloudinaryResponse?.secure_url ? cloudinaryResponse.secure_url : "",
        category,
        
     });
    res.status(201).json(product);
    } catch (error) {
        console.log("Error in createProduct controller", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
    
}


  export const getFeaturedProducts = async (req, res) => {
	 
    try {
		// First try to get from Redis
		let featuredProducts = await redis.get("featured_products");
		
		if (featuredProducts) {
			return res.json(JSON.parse(featuredProducts));
		}

		// If not in Redis, fetch from MongoDB
		featuredProducts = await Product.find({ isFeatured: true }).lean();

		if (!featuredProducts || featuredProducts.length === 0) {
			return res.status(404).json({ message: "No featured products found" });
		}

		// Try to store in Redis with error handling
		try {
			await redis.set("featured_products", JSON.stringify(featuredProducts));
		} catch (redisError) {
			console.error("Error storing featured products in Redis:", redisError);
			// Continue without Redis cache if there's an error
		}

		res.json(featuredProducts);
	} catch (error) {
		console.error("Error in getFeaturedProducts controller:", error);
		res.status(500).json({ 
			message: "Server error", 
			error: error.message 
		});
	}
};

  export const toggleFeaturedProduct = async (req, res) => {
	try {
		const product = await Product.findById(req.params.id);

		if (!product) {
			return res.status(404).json({ message: "Product not found" });
		}

		// Toggle value and save
		product.isFeatured = !product.isFeatured;
		await product.save();

		// Update Redis cache
		await updateFeaturedProductsCache();

		// Send back updated value for frontend
		return res.json({ 
			message: "Product updated successfully", 
			isFeatured: product.isFeatured 
		});
	} catch (error) {
		console.log("Error in toggleFeaturedProduct controller", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

  async function updateFeaturedProductsCache() {
	try {
		const featuredProducts = await Product.find({ isFeatured: true }).lean();
		await redis.set("featured_products", JSON.stringify(featuredProducts)); // match key name
	} catch (error) {
		console.log("Error in updateFeaturedProductsCache:", error.message);
	}
}


   export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).lean();
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        console.log("Error in getProductById controller", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

   export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, image, category, isFeatured } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (image) {
      const cloudinaryResponse = await cloudinary.uploader.upload(image, { folder: "products" });
      product.image = cloudinaryResponse.secure_url;
    }

    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;

    if (typeof isFeatured !== "undefined") {
      product.isFeatured = isFeatured;
    }

    await product.save();
    await updateFeaturedProductsCache();

    res.json({ product });
  } catch (error) {
    console.log("Error in updateProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

   export const getProduct = async (req, res) => {
    try {
         if(!req.params.id){
            return res.status(400).json({ message: "Product id is required" });
         }

        const product = await Product.findById(req.params.id);
        return res.json(product);
    }
     catch(error){
        console.log("Error in getProduct controller", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }

     };

   export const getAllProducts = async (req, res) => {
	try {
		const products = await Product.find({}); // find all products
		res.json({ products });
	} catch (error) {
		console.log("Error in getAllProducts controller", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
	}
};



   export const getProductsByCategory = async (req, res) => {
      const { category } = req.params;
    try{
        const products = await Product.find({ category });
        res.json({ products });
          
    }catch(error){
        console.log("Error in getProductsByCategory controller", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
    
};




  export const getRecommendedProducts = async (req, res) => {

try{

   const product = await Product.aggregate([
    { 
        $sample: { size: 3 }
    },

    {
        $project: {
            _id: 1,
            name: 1,
            description: 1,
            image: 1,
            price: 1,
        }
    }
  ]);

  return res.json(product);


}catch(error){
    console.log("Error in getRecommendedProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });

}

};




export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.image) {
      try {
        // Extract publicId from full image URL (improve here)
        const publicId = product.image.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`products/${publicId}`);
        console.log("Deleted image from Cloudinary");
      } catch (error) {
        console.log("Error deleting image from Cloudinary", error);
      }
    }

    await product.remove();

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log("Error in deleteProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
 