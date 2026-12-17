"use client";

import { useEffect, useMemo, useState } from "react";
import debounce from "lodash/debounce";
import axios from "axios";

import {
  Alert,
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
  TablePagination,
  Snackbar,
} from "@mui/material";

import { Add, Search, People } from "@mui/icons-material";

import CustomerDialog from "@/features/customers/components/CustomerDialog";
import CustomersTable from "@/features/customers/components/CustomersTable";

import { useCustomers } from "@/features/customers/hooks/useCustomers";
import { useCreateCustomer } from "@/features/customers/hooks/useCreateCustomer";
import { useUpdateCustomer } from "@/features/customers/hooks/useUpdateCustomer";
import { useDeleteCustomer } from "@/features/customers/hooks/useDeleteCustomer";

import type { Customer } from "@/features/customers/types/customer.types";
import type { CustomerFormData } from "@/features/customers/schemas/customer.schema";

export default function CustomersPage() {
  const [page, setPage] = useState(0);

  // Search input value shown in the text field.
  const [search, setSearch] = useState("");

  // Debounced search value used by the API query.
  const [searchQuery, setSearchQuery] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );

  const [dialogError, setDialogError] = useState("");

  const [toast, setToast] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  const limit = 10;

  // Debounce API search by 400ms.
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchQuery(value.trim());
        setPage(0);
      }, 400),
    [],
  );

  // Cancel pending debounce when the component unmounts.
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // Fetch customers.
  // Backend pagination starts at 1; MUI pagination starts at 0.
  const { data, isLoading, isError, error, refetch } = useCustomers({
    page: page + 1,
    limit,
    search: searchQuery,
  });

  const createMutation = useCreateCustomer();
  const updateMutation = useUpdateCustomer();
  const deleteMutation = useDeleteCustomer();

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const showToast = (
    message: string,
    severity: "success" | "error" = "success",
  ) => {
    setToast({
      open: true,
      message,
      severity,
    });
  };

  const handleAdd = () => {
    setSelectedCustomer(null);
    setDialogError("");
    setDialogOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setDialogError("");
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    if (isSubmitting) return;

    setDialogOpen(false);
    setSelectedCustomer(null);
    setDialogError("");
  };

  const handleSubmit = async (values: CustomerFormData) => {
    setDialogError("");

    try {
      if (selectedCustomer) {
        await updateMutation.mutateAsync({
          id: selectedCustomer._id,
          values,
        });

        showToast("Customer updated successfully.");
      } else {
        await createMutation.mutateAsync(values);

        setPage(0);
        showToast("Customer created successfully.");
      }

      setDialogOpen(false);
      setSelectedCustomer(null);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 409) {
          setDialogError(
            "A customer with this email already exists. Please use a different email address.",
          );
        } else {
          const serverMessage = error.response?.data?.message;

          setDialogError(
            typeof serverMessage === "string"
              ? serverMessage
              : "Unable to save customer. Please try again.",
          );
        }
      } else {
        setDialogError("Something went wrong. Please try again.");
      }
    }
  };

  const handleDelete = async (customer: Customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.name}?`,
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(customer._id);

      showToast("Customer deleted successfully.");

      // If the last customer on a page was deleted,
      // move back one page when necessary.
      if (data?.customers.length === 1 && page > 0) {
        setPage((previous) => previous - 1);
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message ||
          "Unable to delete customer. Please try again."
        : "Something went wrong. Please try again.";

      showToast(
        typeof message === "string"
          ? message
          : "Unable to delete customer. Please try again.",
        "error",
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-5 sm:p-8">
      {/* Page heading */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <People className="text-indigo-600" />

            <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Manage your customers and their contact information.
          </p>
        </div>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            px: 2.5,
            py: 1.2,
          }}
        >
          Add Customer
        </Button>
      </div>

      {/* Customer list */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              All Customers
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {data?.pagination.total ?? 0} customers
            </p>
          </div>

          <TextField
            size="small"
            placeholder="Search customers..."
            value={search}
            onChange={(event) => {
              const value = event.target.value;

              setSearch(value);
              debouncedSearch(value);
            }}
            sx={{
              width: { xs: "100%", sm: 280 },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <CircularProgress />
          </div>
        ) : isError ? (
          <div className="py-12 text-center">
            <Alert severity="error" className="mb-4">
              {error instanceof Error
                ? error.message
                : "Unable to load customers."}
            </Alert>

            <Button onClick={() => refetch()} variant="outlined">
              Retry
            </Button>
          </div>
        ) : data?.customers.length === 0 ? (
          <div className="py-16 text-center">
            <People
              sx={{
                fontSize: 48,
                color: "#94a3b8",
              }}
            />

            <h3 className="mt-3 font-semibold text-slate-800">
              No customers found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Add a customer to get started.
            </p>

            <Button
              onClick={handleAdd}
              startIcon={<Add />}
              sx={{ mt: 2, textTransform: "none" }}
            >
              Add Customer
            </Button>
          </div>
        ) : (
          <>
            <CustomersTable
              customers={data?.customers ?? []}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            <TablePagination
              component="div"
              count={data?.pagination.total ?? 0}
              page={page}
              onPageChange={(_, newPage) => setPage(newPage)}
              rowsPerPage={limit}
              rowsPerPageOptions={[10]}
            />
          </>
        )}
      </section>

      {/* Add/Edit dialog */}
      <CustomerDialog
        open={dialogOpen}
        customer={selectedCustomer}
        isSubmitting={isSubmitting}
        serverError={dialogError}
        onClearServerError={() => setDialogError("")}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />

      {/* Success/Error toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((previous) => ({ ...previous, open: false }))}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((previous) => ({ ...previous, open: false }))}
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </main>
  );
}
