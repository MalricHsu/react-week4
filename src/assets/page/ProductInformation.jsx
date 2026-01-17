const ProductInformation = ({ initialProduct }) => {
  return (
    <>
      <h2 className="mb-4">Product Information</h2>
      {initialProduct.title ? (
        <div className="card" style={{ maxHeight: "62vh", overflowY: "auto" }}>
          <img
            src={initialProduct.imageUrl}
            className=" img-fluid object-fit-cover d-block mx-auto"
            style={{
              height: "400px",
              width: "auto",
              maxWidth: "100%",
            }}
            alt={initialProduct.title}
          />
          <div className="card-body">
            <h5 className="card-title">
              {initialProduct.title}
              <span className="badge bg-primary ms-2">
                {initialProduct.category}
              </span>
            </h5>
            <p className="card-text">商品描述：{initialProduct.description}</p>
            <p className="card-text">商品內容：{initialProduct.content}</p>
            <p className="card-text">
              價格：
              <del className="text-muted">
                {initialProduct.origin_price}元
              </del>{" "}
              / {initialProduct.price}元
            </p>
            <h5>更多圖片</h5>
            {initialProduct.imagesUrl?.map((image, index) => {
              return (
                image && (
                  <img
                    className="img-fluid object-fit-cover mb-2"
                    src={image}
                    key={index}
                  />
                )
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-muted">請選擇一個商品查看</p>
      )}
    </>
  );
};

export default ProductInformation;
