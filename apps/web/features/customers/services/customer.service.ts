
import { api } from "@/lib/api";

import type {
    ApiResponse,
    Customer,
    CustomerListResponse,
    CustomerFormValues,
} from "../types/customer.types";

interface GetCustomersParams {
    page: number;
    limit: number;
    search: string;
}

export const getCustomers = async (
    params: GetCustomersParams
): Promise<CustomerListResponse> => {
    const response = await api.get<ApiResponse<CustomerListResponse>>(
        "/billing/customers",
        {
            params,
        }
    );

    return response.data.data;
};

export const createCustomer = async (
    values: CustomerFormValues
): Promise<Customer> => {
    const response = await api.post<ApiResponse<{ customer: Customer }>>(
        "/billing/customers",
        values
    );

    return response.data.data.customer;
};

export const updateCustomer = async ({
    id,
    values,
}: {
    id: string;
    values: CustomerFormValues;
}): Promise<Customer> => {
    const response = await api.patch<ApiResponse<{ customer: Customer }>>(
        `/billing/customers/${id}`,
        values
    );

    return response.data.data.customer;
};

export const deleteCustomer = async (
    id: string
): Promise<void> => {
    await api.delete(`/billing/customers/${id}`);
};
