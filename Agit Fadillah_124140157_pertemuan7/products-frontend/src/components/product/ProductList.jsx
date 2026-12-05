import ProductItem from './ProductItem';

function ProductList({ products, categories, onDelete, deletingId }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {products.map((product) => {
        const category = categories.find((item) => item.id === product.category_id);
        const categoryName = category ? category.name : `Kategori #${product.category_id}`;

        return (
          <ProductItem
            key={product.id}
            product={product}
            categoryName={categoryName}
            onDelete={onDelete}
            deleting={deletingId === product.id}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
