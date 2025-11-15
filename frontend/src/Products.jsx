import useCustomQuery from "./Hooks/customquery";

const Products = () => {
  const [data, error, loader] = useCustomQuery(
    "http://127.0.0.1:8000/api/product/"
  );

  if (loader)
    return (
      <p className="text-center text-gray-600 text-lg mt-10 animate-pulse">
        Loading...
      </p>
    );
  if (error)
    return (
      <p className="text-center text-red-500 text-lg mt-10">
        {error}
      </p>
    );

  return (
    <div className="p-6 mx-auto max-w-7xl">
      <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Products
      </h2>

      {data.length === 0 ? (
        <p className="text-gray-500 text-lg text-center mt-10">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {data.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-2xl mb-4 transform transition duration-300 hover:scale-105"
            >
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="rounded-lg mb-4"
                />
              )}

              <h3 className="text-xl font-semibold text-gray-900 mb-2 truncate">
                {product.name}
              </h3>

              <p className="text-green-600 font-bold text-lg">
                ${product.price}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
