function ProductCategory({ children }) {
  return (
    <div className="rounded-lg bg-gray-100 p-6 text-center transition hover:bg-emerald-50">
      <h3 className="font-semibold">{children}</h3>
    </div>
  );
}

export default ProductCategory;
