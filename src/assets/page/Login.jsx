import { useState } from "react";
import axios from "axios";

const Login = ({ baseUrl, setIsAuth, getProduct, showToast }) => {
  //登入頁面輸入帳號密碼
  const [account, setAccount] = useState({
    username: "",
    password: "",
  });

  //輸入input值修改函式
  const handleInput = (e) => {
    const { name, value } = e.target;
    setAccount({
      ...account,
      [name]: value,
    });
  };

  //登入API
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${baseUrl}/v2/admin/signin`, account);
      const { token, expired } = res.data;
      document.cookie = `Token=${token}; expires=${new Date(expired)}`;
      axios.defaults.headers.common["Authorization"] = token;
      setIsAuth(true);
      getProduct();
      showToast("系統通知", "登入成功", "success");
    } catch (err) {
      console.log(err);
      setIsAuth(false);
      showToast("系統通知", `${err.response?.data?.message}`, "danger");
    }
  };

  return (
    <div className="bg-tea-gradient">
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h1 className="text-dark text-center mb-4">Off Mode Control Center</h1>
        <h2 className="mb-5 text-secondary">System Login</h2>
        <form
          className="d-flex flex-column gap-3 w-75"
          style={{ maxWidth: "400px" }}
          onSubmit={handleLogin}
        >
          <div className="form-floating mb-3 ">
            <input
              type="email"
              className="form-control "
              id="username"
              name="username"
              value={account.username}
              placeholder="name@example.com"
              onChange={handleInput}
            />
            <label htmlFor="username">Email address</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={account.password}
              placeholder="Password"
              onChange={handleInput}
            />
            <label htmlFor="password">Password</label>
          </div>
          <button className="btn btn-primary">Login</button>
        </form>
        <p className="mt-5 mb-3 text-muted">&copy; 2026~∞ - HexSchool</p>
      </div>
    </div>
  );
};

export default Login;
