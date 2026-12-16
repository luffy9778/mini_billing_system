const customerService = require("../services/customer.service");

// Create customer
const createCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.createCustomer(req.userId, req.body);

    return res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: { customer },
    });
  } catch (error) {
    next(error);
  }
};

// Get all customers
const getCustomers = async (req, res, next) => {
  try {
    const result = await customerService.getCustomers(
      req.userId,
      req.validatedQuery,
    );

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Get single customer
const getCustomerById = async (req, res, next) => {
  try {
    const customer = await customerService.getCustomerById(
      req.params.id,
      req.userId,
    );

    return res.status(200).json({
      success: true,
      data: { customer },
    });
  } catch (error) {
    next(error);
  }
};

// Update customer
const updateCustomer = async (req, res, next) => {
  try {
    const customer = await customerService.updateCustomer(
      req.params.id,
      req.userId,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: { customer },
    });
  } catch (error) {
    next(error);
  }
};

// Delete customer
const deleteCustomer = async (req, res, next) => {
  try {
    await customerService.deleteCustomer(req.params.id, req.userId);

    return res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
