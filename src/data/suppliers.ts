export const SUPPLIER_CATEGORY_KEYS = [
  'steelProcurement',
  'pipingFittings',
  'machiningTools',
  'specializedServices',
] as const;

export type SupplierCategoryKey = (typeof SUPPLIER_CATEGORY_KEYS)[number];
