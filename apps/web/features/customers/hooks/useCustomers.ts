
"use client";

import { useQuery } from "@tanstack/react-query";

import { getCustomers } from "../services/customer.service";

interface Params {
    page: number;
    limit: number;
    search: string;
}

export const useCustomers = (params: Params) => {
    return useQuery({
        queryKey: ["customers", params],
        queryFn: () => getCustomers(params),
    });
};
