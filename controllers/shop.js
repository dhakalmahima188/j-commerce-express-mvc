const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getProducts = (req, res) => {
  Product.fetchAll((product) => {
    res.render("shop/product-list", {
      data: product,
      title: "All Products",
      path: "/products",
    });
  });
};

exports.getProduct = (req, res) => {
  productId = req.params.productId;
  console.log("ID", productId);
  Product.findById(productId, (product) => {
    console.log("PRODUCT", product);
    res.render("shop/product-detail", {
      product: product,
      title: product.title,
      path: "/products",
    });
  });
};

exports.getCart = (req, res) => {
  console.log("ingetcart");
  Cart.getAllCart((item) => {  
    console.log(item) 
    res.render("shop/cart", {
      title: "cart",
      products : item.products,
      totalPrice : item.totalPrice 
    });
  });
};

exports.getOrders = (req, res) => {
  res.render("shop/orders", {
    title: "orders",
    path: "/orders",
  });
};

exports.postCart = (req, res) => {
  productId = req.body.productId;
  Product.findById(productId, (product) => {
    console.log(productId, product.price, product.title);
    Cart.addProduct(productId, product.price, product.title);
  });
  console.log("here", productId);
  res.redirect("/cart");
};

exports.getCheckout = (req, res) => {
  res.render("shop/checkout", { title: "checkout", path: "/checkout" });
};
