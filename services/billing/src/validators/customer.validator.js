const { z } = require("zod");

const customerBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email")
    .max(254),

  phone: z
    .string()
    .trim()
    .max(20, "Phone cannot exceed 20 characters")
    .optional(),
});

const customerIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid customer ID");

const createCustomerSchema = z.object({
  body: customerBodySchema,
});

const updateCustomerSchema = z.object({
  params: z.object({
    id: customerIdSchema,
  }),

  body: customerBodySchema
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "Provide at least one field to update",
    ),
});

const customerParamsSchema = z.object({
  params: z.object({
    id: customerIdSchema,
  }),
});

// Pagination and search validation
const getCustomersSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1, "Page must be at least 1").default(1),

    limit: z.coerce
      .number()
      .int()
      .min(1, "Limit must be at least 1")
      .max(100, "Maximum limit is 100")
      .default(10),

    search: z
      .string()
      .trim()
      .max(100, "Search cannot exceed 100 characters")
      .optional(),
  }),
});

module.exports = {
  createCustomerSchema,
  updateCustomerSchema,
  customerParamsSchema,
  getCustomersSchema,
};
