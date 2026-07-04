
import ProductDistribution from "../components/ProductDistribution";
import TopSellingProducts from "../components/TopSellingProducts";
import ProductSalesChart from "../components/ProductSalesChart";
import RecentSalesList from "../components/RecentSalesList";
const Products = () => {
  return (
  <div className="select-none bg-[#97d8d0]/10 mt-24 p-6">
  <div className="flex justify-between gap-1">
    <ProductDistribution />
    <TopSellingProducts />
    <ProductSalesChart />
  </div>

  <RecentSalesList />
</div>
       

  );
};

export default Products;