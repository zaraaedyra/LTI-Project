export type Category = "KOST" | "UMKM"

export interface Place {
  id: number
  category: Category
  name: string
  link_gmaps: string
  contact: string
  coordinates: {
    lat: number
    lng: number
  }
  image_url: string
  description?: string
}
