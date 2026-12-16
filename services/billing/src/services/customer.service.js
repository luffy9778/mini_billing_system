const Customer = require("../models/customer.model");
const AppError = require("../utils/AppError");

// Create customer
const createCustomer = async (userId, customerData) => {
  try {
    const customer = await Customer.create({
      ...customerData,
      userId,
    });

    return customer;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("A customer with this email already exists", 409);
    }

    throw error;
  }
};

// Get customers with pagination and search
const getCustomers = async (userId, { page, limit, search }) => {
  const filter = { userId };

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const searchRegex = new RegExp(escapedSearch, "i");

    filter.$or = [
      { name: searchRegex },
      { email: searchRegex },
      { phone: searchRegex },
    ];
  }

  const skip = (page - 1) * limit;

  const [customers, total] = await Promise.all([
    Customer.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit),

    Customer.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    customers,

    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

// Get single customer
const getCustomerById = async (customerId, userId) => {
  const customer = await Customer.findOne({
    _id: customerId,
    userId,
  });

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  return customer;
};

// Update customer
const updateCustomer = async (customerId, userId, updateData) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      {
        _id: customerId,
        userId,
      },
      {
        $set: updateData,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!customer) {
      throw new AppError("Customer not found", 404);
    }

    return customer;
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("A customer with this email already exists", 409);
    }

    throw error;
  }
};

// Delete customer
const deleteCustomer = async (customerId, userId) => {
  const customer = await Customer.findOneAndDelete({
    _id: customerId,
    userId,
  });

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  return customer;
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
