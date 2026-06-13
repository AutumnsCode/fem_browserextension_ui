
import { Extensions } from "../data/extensions";
import { filterOption } from "../types";

export const fetchExtensions = async (filter: filterOption = "all") => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (filter === "all") return Extensions

  const isActive = filter === "active"
  return Extensions.filter((ext) => ext.isActive === isActive)
}