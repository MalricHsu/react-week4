import Pagination from "../components/Pagination";

const ProductList = ({
  openModalInstance,
  defaultModalState,
  products,
  setInitialProduct,
  openDeleteModalInstance,
}) => {
  return (
    <>
      <div className="d-flex align-items-center justify-content-between">
        <h2 className="mb-3">Product List</h2>
        <button
          type="button"
          className="btn btn-primary text-dark fw-bold"
          onClick={() => {
            openModalInstance("create", defaultModalState);
          }}
        >
          建立新的產品
        </button>
      </div>
      <table className="table align-middle mb-5">
        <thead>
          <tr>
            <th scope="col">分類</th>
            <th scope="col">產品名稱</th>
            <th scope="col" className="text-center">
              原價
            </th>
            <th scope="col" className="text-center">
              售價
            </th>
            <th scope="col" className="text-center">
              是否啟用
            </th>
            <th scope="col" className="text-center">
              查看細節
            </th>
            <th scope="col" className="text-center">
              編輯
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            return (
              <tr key={product.id}>
                <th>{product.category}</th>
                <th>{product.title}</th>
                <td className="text-center">{product.origin_price}</td>
                <td className="text-center">{product.price}</td>
                <td className="text-center">
                  {product.is_enabled ? (
                    <span className="text-pudding">啟用</span>
                  ) : (
                    "未啟用"
                  )}
                </td>
                <td className="text-center">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={() => {
                      setInitialProduct(product);
                    }}
                  >
                    查看細節
                  </button>
                </td>
                <th className="text-center">
                  <div className="btn-group">
                    <button
                      type="button"
                      className="btn btn-outline-success btn-sm"
                      onClick={() => {
                        openModalInstance("edit", product);
                      }}
                    >
                      編輯
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => {
                        openDeleteModalInstance(product);
                      }}
                    >
                      刪除
                    </button>
                  </div>
                </th>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default ProductList;
