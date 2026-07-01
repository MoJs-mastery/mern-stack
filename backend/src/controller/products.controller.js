import Product from "../models/products.model.js";
export const getAllProducts = async (req, res) => {
 try {
         const filter = {};

        if (req.query.name) {
            filter.name = { $regex: req.query.name, $options: "i" };
        }

        if (req.query.price) {
            filter.price = req.query.price;
        }

        const products = await Product.find(filter).sort({ createdAt: -1 });
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};
export const createProduct = async (req, res) => {
    const { name, discription, price, imageURL } = req.body;

    try {
        if (!name?.trim() || !discription?.trim() || !imageURL?.trim() || price === undefined) {
            return res.status(400).json({
                message: "Please provide name, description, price and imageURL",
            });
        }
        const product = await Product.create({
            name,
            discription,
            price,
            imageURL,
        });

        return res.status(201).json(product);
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};
export const getProductById = async (req, res) => {
    try {
        const productById = await Product.findById(req.params.id);

        if (!productById) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json(productById);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const updateProductById = async (req, res) => {
    const product = req.params.id;
    const { name, discription, price, imageURL } = req.body;
    try {
        const updatedProduct = await Product.findByIdAndUpdate(product,
            { name, discription, price, imageURL },
            { new: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const deleteProductById = async (req, res) => {
    const productId = req.params.id;

    try {
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }

}
