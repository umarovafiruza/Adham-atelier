import { getProducts } from '@/lib/db';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { HomeView } from '@/components/home/HomeView';

export default async function HomePage() {
  const allProducts = await getProducts().catch(() => MOCK_PRODUCTS);
  const newArrivals = allProducts.filter((p) => p.isNewArrival).slice(0, 4);

  return <HomeView newArrivals={newArrivals} allProducts={allProducts} />;
}
