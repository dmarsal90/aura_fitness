/** Public storefront DTOs; map from real PostgreSQL schema via server repositories. */
export type Money = { minor: number; currency: string };
export type Attribute = { key: string; label: string; value: string; hex?: string };
export type ImageProfile = 'thumbnail' | 'card' | 'detail' | 'zoom' | 'cutout' | 'hero' | 'category';
export type ImageRendition = { profile: ImageProfile; url: string; width: number; height: number; bytes: number; format: 'webp' | 'avif' | 'png' | 'jpeg'; hasAlpha: boolean };
export type CatalogImage = { id: string; url: string; alt: string; width: number; height: number; cutoutUrl?: string; renditions?: ImageRendition[]; anchor?: { x: number; y: number } };
export type Variant = { id: string; sku: string; attributes: Attribute[]; price: Money; stock: number; images: CatalogImage[]; active: boolean };
export type Product = { id: string; slug: string; name: string; description: string; categorySlug: string; collectionSlugs: string[]; published: boolean; images: CatalogImage[]; variants: Variant[]; featured: boolean };
export type Category = { slug: string; name: string; parentSlug?: string };
export type Collection = { slug: string; name: string; description?: string };
export type StoreSettings = { name: string; descriptor: string; instagram: string; locale: string; currency: string | null; whatsappPhone: string | null; canonicalOrigin: string | null; demo: boolean };
export type CatalogFilters = { q?: string; category?: string; collection?: string; attributes?: Record<string,string[]>; inStock?: boolean; minMinor?: number; maxMinor?: number; sort?: 'newest' | 'price-asc' | 'price-desc'; cursor?: string };
export interface CatalogRepository {
  list(filters: CatalogFilters): Promise<{ items: Product[]; total: number; nextCursor: string | null }>;
  getBySlug(slug: string): Promise<Product | null>;
  listCategories(): Promise<Category[]>;
  listCollections(): Promise<Collection[]>;
}
export interface StoreSettingsRepository { get(): Promise<StoreSettings>; }
export type InquiryIntent = { id: string; timestamp: string; source: 'product' | 'selection'; kind: 'interest' | 'restock'; items: { productId: string; variantId: string; quantity: number }[] };
export interface InquiryEventSink { record(event: InquiryIntent): Promise<void>; }

/** Server-only storage port; never import into public client bundles. */
export interface MediaStoragePort {
  putValidated(key: string, bytes: Uint8Array, contentType: string): Promise<void>;
  deleteUnreferenced(key: string): Promise<void>;
  resolvePublishedUrl(key: string): string;
}
