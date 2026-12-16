const express = require("express");

const authenticate = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");

const customerController = require("../controllers/customer.controller");

const {
  createCustomerSchema,
  updateCustomerSchema,
  customerParamsSchema,
  getCustomersSchema,
} = require("../validators/customer.validator");

const router = express.Router();

router.use(authenticate);

router
  .route("/customers")
  .post(validate(createCustomerSchema), customerController.createCustomer)
  .get(validate(getCustomersSchema), customerController.getCustomers);

router
  .route("/customers/:id")
  .get(validate(customerParamsSchema), customerController.getCustomerById)
  .patch(validate(updateCustomerSchema), customerController.updateCustomer)
  .delete(validate(customerParamsSchema), customerController.deleteCustomer);

module.exports = router;
