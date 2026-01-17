const DeleteModal = ({
  deleteModalRef,
  defaultProduct,
  closeDeleteModalInstance,
  deleteProductBtn,
}) => {
  return (
    <>
      <div
        className="modal fade"
        id="delProductModal"
        tabIndex="-1"
        ref={deleteModalRef}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5">刪除產品</h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  closeDeleteModalInstance();
                }}
              ></button>
            </div>
            <div className="modal-body">
              你是否要刪除
              <span className="text-danger fw-bold">
                {defaultProduct?.title}
              </span>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-info"
                onClick={() => {
                  closeDeleteModalInstance(defaultProduct);
                }}
              >
                取消
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  deleteProductBtn(defaultProduct.title);
                }}
              >
                刪除
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
