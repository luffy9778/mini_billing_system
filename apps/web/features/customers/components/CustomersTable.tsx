"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
} from "@mui/material";

import { EditOutlined, DeleteOutlineOutlined } from "@mui/icons-material";

import type { Customer } from "../types/customer.types";

interface CustomersTableProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomersTable({
  customers,
  onEdit,
  onDelete,
}: CustomersTableProps) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        border: "1px solid #e2e8f0",
        borderRadius: 3,
      }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f8fafc" }}>
            <TableCell>Customer</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer._id} hover>
              <TableCell>
                <div className="font-medium text-slate-900">
                  {customer.name}
                </div>
              </TableCell>

              <TableCell>{customer.email}</TableCell>

              <TableCell>
                {customer.phone || (
                  <Chip label="Not provided" size="small" variant="outlined" />
                )}
              </TableCell>

              <TableCell align="right">
                <IconButton
                  aria-label={`Edit ${customer.name}`}
                  color="primary"
                  onClick={() => onEdit(customer)}
                >
                  <EditOutlined />
                </IconButton>

                <IconButton
                  aria-label={`Delete ${customer.name}`}
                  color="error"
                  onClick={() => onDelete(customer)}
                >
                  <DeleteOutlineOutlined />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}

          {customers.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No customers found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
