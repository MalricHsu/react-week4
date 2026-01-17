import axios from "axios";

const UpdateModal = ({
  baseUrl,
  apiPath,
  modalRef,
  defaultProduct,
  setDefaultProduct,
  modalName,
  closeModalInstance,
  updateProduct,
  showToast,
}) => {
  //修改 新增/編輯 Modal 欄位的函式
  const handleModalInput = (e) => {
    const { name, value, type, checked } = e.target;
    setDefaultProduct((pre) => ({
      ...pre,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  //修改 新增/編輯 Modal->陣列照片 欄位的函式
  const handleImagesChange = (e, index) => {
    const { value } = e.target;
    setDefaultProduct((pre) => {
      const newImage = [...pre.imagesUrl];
      newImage[index] = value;
      return { ...pre, imagesUrl: newImage };
    });
  };

  //上傳圖片
  const handleUpPhoto = async (e) => {
    // console.log(e.target.files[0]);
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file-to-upload", file);
    try {
      const res = await axios.post(
        `${baseUrl}/v2/api/${apiPath}/admin/upload`,
        formData
      );
      setDefaultProduct((pre) => {
        return { ...pre, imageUrl: res.data.imageUrl };
      });
      showToast("系統通知", "上傳圖片成功", "success");
    } catch (error) {
      showToast("系統通知", `${error.response?.data?.message}`, "danger");
    }
  };

  //新增陣列照片按鈕
  const addImageBtn = () => {
    const newImage = [...defaultProduct.imagesUrl, ""];
    setDefaultProduct((pre) => {
      return { ...pre, imagesUrl: newImage };
    });
  };

  //移除陣列照片按鈕
  const removeImageBtn = () => {
    const newImage = [...defaultProduct.imagesUrl];
    newImage.pop();
    setDefaultProduct((pre) => {
      return { ...pre, imagesUrl: newImage };
    });
  };
  return (
    <>
      <div id="productModal" className="modal" ref={modalRef}>
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-bottom">
              <h5 className="modal-title fs-4">
                {modalName === "create" ? "新增產品" : "編輯產品"}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => closeModalInstance()}
              ></button>
            </div>

            <div className="modal-body p-4">
              <div className="row g-4">
                <div
                  className="col-md-4"
                  style={{ maxHeight: "75vh", overflowY: "auto" }}
                >
                  <div className="mb-5">
                    <label htmlFor="fileInput" className="form-label">
                      圖片上傳
                    </label>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      className="form-control"
                      id="fileInput"
                      onChange={(e) => handleUpPhoto(e)}
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="primary-image" className="form-label">
                      主圖
                    </label>
                    <div className="input-group">
                      <input
                        name="imageUrl"
                        value={defaultProduct.imageUrl}
                        onChange={(e) => handleModalInput(e)}
                        type="text"
                        id="primary-image"
                        className="form-control"
                        placeholder="請輸入圖片連結"
                      />
                    </div>
                    {defaultProduct.imageUrl ? (
                      <img
                        src={defaultProduct.imageUrl}
                        alt={defaultProduct.title}
                        className="img-fluid"
                      />
                    ) : null}
                  </div>

                  {/* 副圖 */}
                  <div className="border border-2 border-dashed rounded-3 p-3">
                    {defaultProduct.imagesUrl?.map((image, index) => (
                      <div key={index} className="mb-2">
                        <label
                          htmlFor={`imagesUrl-${index + 1}`}
                          className="form-label"
                        >
                          副圖 {index + 1}
                        </label>
                        <input
                          id={`imagesUrl-${index + 1}`}
                          value={image}
                          onChange={(e) => {
                            handleImagesChange(e, index);
                          }}
                          type="text"
                          placeholder={`圖片網址 ${index + 1}`}
                          className="form-control mb-2"
                        />
                        {image && (
                          <img
                            src={image}
                            alt={`副圖 ${index + 1}`}
                            className="img-fluid mb-2"
                          />
                        )}
                        <div className="btn-group w-100">
                          {defaultProduct.imagesUrl.length < 5 &&
                            defaultProduct.imagesUrl[
                              defaultProduct.imagesUrl.length - 1
                            ] !== "" && (
                              <button
                                className="btn btn-outline-success btn-sm w-100"
                                onClick={() => addImageBtn()}
                              >
                                新增圖片
                              </button>
                            )}
                          {defaultProduct.imagesUrl.length > 1 && (
                            <button
                              className="btn btn-outline-danger btn-sm w-100"
                              onClick={() => removeImageBtn()}
                            >
                              取消圖片
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-md-8">
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                      標題
                    </label>
                    <input
                      name="title"
                      value={defaultProduct.title}
                      onChange={(e) => handleModalInput(e)}
                      id="title"
                      type="text"
                      className="form-control"
                      placeholder="請輸入標題"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="category" className="form-label">
                      分類
                    </label>
                    <input
                      name="category"
                      value={defaultProduct.category}
                      onChange={(e) => handleModalInput(e)}
                      id="category"
                      type="text"
                      className="form-control"
                      placeholder="請輸入分類"
                    />
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-6">
                      <label htmlFor="unit" className="form-label">
                        單位
                      </label>
                      <input
                        name="unit"
                        value={defaultProduct.unit}
                        onChange={(e) => handleModalInput(e)}
                        id="unit"
                        type="text"
                        className="form-control"
                        placeholder="請輸入單位"
                      />
                    </div>
                    <div className="col-6">
                      <label htmlFor="rate" className="form-label">
                        評價
                      </label>
                      <input
                        name="rate"
                        value={defaultProduct.rate}
                        onChange={(e) => handleModalInput(e)}
                        id="rate"
                        type="number"
                        min="1"
                        max="10"
                        className="form-control"
                        placeholder="請輸入評價"
                      />
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-6">
                      <label htmlFor="origin_price" className="form-label">
                        原價
                      </label>
                      <input
                        name="origin_price"
                        value={defaultProduct.origin_price}
                        onChange={(e) => handleModalInput(e)}
                        id="origin_price"
                        type="number"
                        className="form-control"
                        placeholder="請輸入原價"
                      />
                    </div>
                    <div className="col-6">
                      <label htmlFor="price" className="form-label">
                        售價
                      </label>
                      <input
                        name="price"
                        value={defaultProduct.price}
                        onChange={(e) => handleModalInput(e)}
                        id="price"
                        type="number"
                        className="form-control"
                        placeholder="請輸入售價"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                      產品描述
                    </label>
                    <textarea
                      name="description"
                      value={defaultProduct.description}
                      onChange={(e) => handleModalInput(e)}
                      id="description"
                      className="form-control"
                      rows={4}
                      placeholder="請輸入產品描述"
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="content" className="form-label">
                      說明內容
                    </label>
                    <textarea
                      name="content"
                      value={defaultProduct.content}
                      onChange={(e) => handleModalInput(e)}
                      id="content"
                      className="form-control"
                      rows={4}
                      placeholder="請輸入說明內容"
                    ></textarea>
                  </div>

                  <div className="form-check">
                    <input
                      name="is_enabled"
                      value={defaultProduct.is_enabled}
                      onChange={(e) => handleModalInput(e)}
                      type="checkbox"
                      className="form-check-input"
                      id="isEnabled"
                    />
                    <label className="form-check-label" htmlFor="isEnabled">
                      是否啟用
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer border-top bg-light">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => closeModalInstance()}
              >
                取消
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  updateProduct();
                }}
              >
                確認
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateModal;
