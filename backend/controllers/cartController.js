import Cart from "../models/Cart.js";


// Add to Cart
export const addToCart = async (req, res) => {
  try {
    const { productId, name, image, price } = req.body;

    // Check if product already exists in cart
    const existingProduct = await Cart.findOne({ productId });

    if (existingProduct) {
      existingProduct.quantity += 1;

      await existingProduct.save();

      return res.status(200).json({
        success: true,
        message: "Quantity Updated",
        cart: existingProduct,
      });
    }

    // Create new cart item
    const cartItem = await Cart.create({
      productId,
      name,
      image,
      price,
      quantity: 1,
    });

    res.status(201).json({
      success: true,
      message: "Product Added To Cart",
      cart: cartItem,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// Get Cart Items

export const getCart = async (req, res) => {
  try {

    const cartItems = await Cart.find();

    res.status(200).json({
      success: true,
      totalItems: cartItems.length,
      cart: cartItems,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Update Cart Item

export const updateCart = async (req, res) => {
  try {

    const { quantity } = req.body;

    const cartItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart Item Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cart Updated Successfully",
      cart: cartItem,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Delete Cart Item

export const deleteCart = async (req, res) => {
  try {

    const cartItem = await Cart.findByIdAndDelete(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart Item Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item Removed Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


