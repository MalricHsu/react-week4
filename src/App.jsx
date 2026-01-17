import { useState, useEffect, useRef } from "react";
import { Modal } from "bootstrap";
import axios from "axios";
import Login from "./assets/page/Login";
import ProductList from "./assets/page/ProductList";
import ProductInformation from "./assets/page/ProductInformation";
import UpdateModal from "./assets/components/UpdateModal";
import DeleteModal from "./assets/components/DeleteModal";
import Pagination from "./assets/components/Pagination";
import ToastMessage from "./assets/components/ToastMessage";

function App() {
  //api路徑
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const apiPath = import.meta.env.VITE_API_PATH;

  //是否通過帳號驗證
  const [isAuth, setIsAuth] = useState(false);

  //查看細節商品
  const [initialProduct, setInitialProduct] = useState({});

  //登出API
  const handleLogout = async () => {
    try {
      await axios.post(`${baseUrl}/v2/logout`);
    } catch (error) {
      alert(error.response?.data?.message);
    } finally {
      //寫過期的時間就會自動登出
      document.cookie =
        "Token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      delete axios.defaults.headers.common["Authorization"];
      setIsAuth(false);
      showToast("系統通知", "登出成功", "success");
    }
  };

  const [products, setProduct] = useState([]);
  //取得商品API
  const getProduct = async (page = 1) => {
    try {
      const res = await axios.get(
        `${baseUrl}/v2/api/${apiPath}/admin/products?page=${page}`
      );
      console.log(res.data.products);
      setProduct(res.data.products);
      setPageInfo(res.data.pagination);
    } catch (error) {
      console.log(error);
      showToast("系統通知", `${error.response?.data.message}`, "danger");
    }
  };

  //驗證API
  const checkLogin = async () => {
    try {
      await axios.post(`${baseUrl}/v2/api/user/check`);
      setIsAuth(true);
      getProduct();
    } catch (error) {
      console.log(error);
      setIsAuth(false);
    }
  };

  //取出token後，如果有token直接驗證通過（避免瀏覽器重整，需要重新登入）
  useEffect(() => {
    const token = document.cookie.replace(
      /(?:(?:^|.*;\s*)Token\s*=\s*([^;]*).*$)|^.*$/,
      "$1"
    );
    if (token) {
      axios.defaults.headers.common["Authorization"] = token;
      checkLogin();
    } else {
      setIsAuth(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //Modal的物件初始值
  const defaultModalState = {
    imageUrl: "",
    title: "",
    category: "",
    unit: "",
    rate: "",
    origin_price: "",
    price: "",
    description: "",
    content: "",
    is_enabled: 0,
    imagesUrl: [""],
  };
  //Modal物件裡面的值，判斷是否是新增還是修改
  const [defaultProduct, setDefaultProduct] = useState(defaultModalState);
  //判斷我要新增還是修改
  const [modalName, setModalName] = useState(null);

  //取出新增/編輯 Modal DOM元素
  const modalRef = useRef(null);
  //建立 新增/修改 Modal的實例
  useEffect(() => {
    new Modal(modalRef.current, { backdrop: false });
  }, []);
  //建立 新增/編輯 Modal的實例
  const openModalInstance = (mode, product) => {
    setModalName(mode);
    if (mode === "create") {
      setDefaultProduct(defaultModalState);
    } else if (mode === "edit") {
      setDefaultProduct(product);
    }
    const modalInstance = Modal.getInstance(modalRef.current); //取得實例
    modalInstance.show();
  };

  //關閉 新增/編輯 Modal的函式
  const closeModalInstance = () => {
    const modalInstance = Modal.getInstance(modalRef.current); //取得實例
    modalInstance.hide();
  };

  //post put API 新增修改API
  const updateProduct = async () => {
    let url = "";
    let method = "";
    if (modalName === "create") {
      url = `${baseUrl}/v2/api/${apiPath}/admin/product`;
      method = "post";
    } else if (modalName === "edit") {
      url = `${baseUrl}/v2/api/${apiPath}/admin/product/${defaultProduct.id}`;
      method = "put";
    }

    const productData = {
      data: {
        ...defaultProduct,
        origin_price: Number(defaultProduct.origin_price),
        price: Number(defaultProduct.price),
        rate: defaultProduct.rate || 0,
        is_enabled: defaultProduct.is_enabled ? 1 : 0,
        imagesUrl: (defaultProduct.imagesUrl || []).filter((url) => url !== ""),
      },
    };

    try {
      await axios[method](url, productData);
      getProduct();
      closeModalInstance();
      if (modalName === "create") {
        showToast("系統通知", "新增產品成功", "success");
      } else {
        showToast("系統通知", "修改產品成功", "success");
      }
    } catch (error) {
      showToast("系統通知", `${error.response?.data?.message}`, "danger");
    }
  };

  //取出新增/編輯 Modal DOM元素
  const deleteModalRef = useRef(null);

  //建立 刪除 Modal的實例
  useEffect(() => {
    new Modal(deleteModalRef.current, { backdrop: false });
  }, []);

  //打開 刪除 Modal的函式
  const openDeleteModalInstance = (product) => {
    setDefaultProduct(product);
    const modalInstance = Modal.getInstance(deleteModalRef.current);
    modalInstance.show();
  };

  //關閉 刪除 Modal的函式
  const closeDeleteModalInstance = () => {
    const modalInstance = Modal.getInstance(deleteModalRef.current);
    modalInstance.hide();
  };

  //刪除API
  const deleteProduct = async () => {
    try {
      await axios.delete(
        `${baseUrl}/v2/api/${apiPath}/admin/product/${defaultProduct.id}`
      );
    } catch (error) {
      showToast("系統通知", `${error.response?.data?.message}`, "danger");
    }
  };

  //刪除按鈕
  const deleteProductBtn = async (product) => {
    try {
      await deleteProduct();
      getProduct();
      closeDeleteModalInstance();
      showToast("系統通知", `刪除${product}成功`, "success");
    } catch (error) {
      showToast("系統通知", `${error.response?.data?.message}`, "danger");
    }
  };

  //建立page資料
  const [pageInfo, setPageInfo] = useState({});
  const handlePage = (page) => {
    getProduct(page);
  };

  //toast訊息
  const [toastContext, setToastContext] = useState({
    title: "",
    body: "",
    type: "",
    time: "",
  });

  //時間格式
  const getFormattedTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const date = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return `${year}/${month}/${date} ${hours}:${minutes}`;
  };

  //訊息包成一個函式
  const showToast = (title, body, type) => {
    setToastContext({
      title,
      body,
      type,
      id: Date.now(),
      time: getFormattedTime(),
    });
  };
  return (
    <>
      {isAuth ? (
        <div>
          <div className="container mt-5">
            <div className="row mb-5 border-bottom border-dark border-4">
              <div className="col-6">
                <h2 className="text-dark">Off Mode Control Center</h2>
              </div>
              <div className="col-6 text-end">
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    handleLogout();
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-md-8">
                <ProductList
                  openModalInstance={openModalInstance}
                  defaultModalState={defaultModalState}
                  products={products}
                  setInitialProduct={setInitialProduct}
                  openDeleteModalInstance={openDeleteModalInstance}
                  pageInfo={pageInfo}
                  handlePage={handlePage}
                />
              </div>
              <div className="col-md-4 gx-5">
                <ProductInformation initialProduct={initialProduct} />
              </div>
            </div>
            <div className="row">
              <Pagination pageInfo={pageInfo} handlePage={handlePage} />
            </div>
          </div>
        </div>
      ) : (
        <Login
          baseUrl={baseUrl}
          setIsAuth={setIsAuth}
          getProduct={getProduct}
          showToast={showToast}
        />
      )}
      <UpdateModal
        baseUrl={baseUrl}
        apiPath={apiPath}
        modalRef={modalRef}
        defaultProduct={defaultProduct}
        setDefaultProduct={setDefaultProduct}
        modalName={modalName}
        closeModalInstance={closeModalInstance}
        updateProduct={updateProduct}
        showToast={showToast}
      />
      <DeleteModal
        deleteModalRef={deleteModalRef}
        defaultProduct={defaultProduct}
        closeDeleteModalInstance={closeDeleteModalInstance}
        deleteProductBtn={deleteProductBtn}
      />
      <ToastMessage toastContext={toastContext} />
    </>
  );
}
export default App;
