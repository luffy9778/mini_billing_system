
export interface Customer {
    _id: string;
    name: string;
    email: string;
    phone?: string;
}

export interface CustomerFormValues {
    name: string;
    email: string;
    phone?: string;
}

export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface CustomerListResponse {
    customers: Customer[];
    pagination: Pagination;
}

export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}
