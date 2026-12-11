import db from "@/lib/db";
import { requireAdminSession } from "@/lib/admin-session";
import ProductForm from "./components/product-form";

export default async function ProductIdPage({ params }: {
  params: { productId: string };
}) {
  await requireAdminSession();

  const product = await db.product.findUnique({
    where: { id: params.productId },
  });

  return <ProductForm initialData={product} />;
}
