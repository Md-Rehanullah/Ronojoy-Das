export type ArtworkCategory = "photography" | "poster" | "social" | "carousel" | "printable" | "brand_identity" | "shippin" | "linkedin" | "other";
export type InquiryType = "print_purchase" | "custom_poster" | "photoshoot";
export type InquiryStatus = "new" | "in_progress" | "completed" | "archived";

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  category: ArtworkCategory;
  image_url: string;
  raw_image_url?: string | null;
  aspect_ratio: number;
  camera_model?: string | null;
  lens?: string | null;
  exif_settings?: string | null;
  print_medium?: string | null;
  dimensions?: string | null;
  edition_info?: string | null;
  price_inr?: number | null;
  price_usd?: number | null;
  featured: boolean;
  sort_order: number;
  created_at?: string;
  client?: string;
  year?: string;
  description?: string;
  tags?: string[];
}

export interface Inquiry {
  id?: string;
  client_name: string;
  client_email: string;
  inquiry_type: InquiryType;
  artwork_id?: string | null;
  selected_frame?: string | null;
  selected_size?: string | null;
  message: string;
  status?: InquiryStatus;
  created_at?: string;
}

export interface InquiryFormValues extends Omit<Inquiry, "id" | "status" | "created_at"> {
  honeypot?: string;
}

export interface FrameOption {
  id: string;
  label: string;
  detail: string;
}
