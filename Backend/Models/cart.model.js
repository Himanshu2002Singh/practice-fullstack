// product id --> product table (name tittle price discount stock )
// user id --> user table (name , email password , )
 // quantity     

const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');
const User = require('../Models/user.model')
const Product = require('../Models/product.model');

const cart = db.define('Cart',{ 
    quantaty:{
        type:DataTypes.INTEGER,
         allowNull:false,
         defaultValue:1
    }
})

// user maping with cart store a userid 
User.hasMany(cart,{foreignKey:'userid'});
cart.belongsTo(User,{foreignKey:'userid'});

// product maping with cart to fetch a data of product

Product.hasMany(cart,{foreignKey:'productid'})
cart.belongsTo(Product,{foreignKey:'productid'})



module.exports= cart
