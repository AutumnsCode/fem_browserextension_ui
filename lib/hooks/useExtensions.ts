import { useQuery } from "@tanstack/react-query";
import { filterOption } from "../types";

export const useExtensions = (option: filterOption) => {
  const {data, isFetching } = useQuery()
}