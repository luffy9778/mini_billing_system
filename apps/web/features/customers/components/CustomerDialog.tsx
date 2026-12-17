"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  customerSchema,
  type CustomerFormData,
} from "../schemas/customer.schema";

import type { Customer } from "../types/customer.types";

interface CustomerDialogProps {
  open: boolean;
  customer: Customer | null;
  isSubmitting: boolean;
  serverError: string;
  onClearServerError: () => void;
  onClose: () => void;
  onSubmit: (values: CustomerFormData) => void;
}

export default function CustomerDialog({
  open,
  customer,
  isSubmitting,
  serverError,
  onClearServerError,
  onClose,
  onSubmit,
}: CustomerDialogProps) {
  const { control, handleSubmit, reset } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  // Populate the form whenever the selected customer changes.
  // Reset to empty values when creating a new customer.
  const handleDialogEnter = () => {
    reset({
      name: customer?.name ?? "",
      email: customer?.email ?? "",
      phone: customer?.phone ?? "",
    });
  };

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        transition: {
          onEnter: handleDialogEnter,
        },
      }}
    >
      <DialogTitle>{customer ? "Edit Customer" : "Add Customer"}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent className="space-y-4">
          {/* Server-side error */}
          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Customer Name"
                placeholder="Enter customer name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                margin="normal"
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                onChange={(event) => {
                  field.onChange(event);
                  onClearServerError();
                }}
                fullWidth
                label="Email Address"
                placeholder="Enter email address"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                margin="normal"
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number (Optional)"
                placeholder="Enter phone number"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                margin="normal"
              />
            )}
          />
        </DialogContent>

        <DialogActions className="px-6 pb-5">
          <Button onClick={onClose} color="inherit" disabled={isSubmitting}>
            Cancel
          </Button>

          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : customer
                ? "Update Customer"
                : "Add Customer"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
