const User = require('../model/User');
const Order = require('../model/Order');
const Product = require('../model/Product');

const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({role: 'user'});
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();
        const orders = await Order.find({})
        const totalRevenueData=orders.reduce((acc, order) => acc + order.totalPrice, 0);
        const totalRevenue = totalRevenueData.toFixed(2);
        res.status(200).json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching admin stats', error: error.message });
    }
};

module.exports = {
    getAdminStats
};

        
        