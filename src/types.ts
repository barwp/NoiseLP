export interface DTFOption {
  id: string;
  name: string;
  price: number;
}

export interface ShirtOption {
  id: string;
  name: string;
  price: number;
}

export interface BrandPackageTier {
  pcs: number;
  price: number;
}

export interface BrandPackageType {
  id: string;
  name: string;
  tiers: BrandPackageTier[];
}

export interface UpgradeOption {
  id: string;
  label: string;
  additionalCost: number;
}

export interface CatalogueItem {
  id: string;
  title: string;
  image: string;
  category: 'Satuan' | 'Brand Package';
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
