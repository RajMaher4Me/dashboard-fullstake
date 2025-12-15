export async function generateMetadata({ params }) {
  return {
    title: "Edit Product | Inventory Dashboard",
    description: "Update product details, stock levels, and specifications in your inventory.",
    robots: "noindex, nofollow",
  };
}

import { EditProduct } from "@/section/Dashboard";

export default function editProductPage({params}) {
  return <EditProduct params={params} />
}