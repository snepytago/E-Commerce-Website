document.addEventListener("DOMContentLoaded", () => {
  // Lấy form trong trang login (trang bạn chỉ có 1 form)
  const form = document.querySelector("main form");
  if (!form) return;

  // Lấy 2 input theo type (đúng với HTML hiện tại của bạn)
  const emailInputEl = form.querySelector('input[type="text"]');
  const passInputEl = form.querySelector('input[type="password"]');

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = (emailInputEl?.value || "").trim();
    const passInput = passInputEl?.value || "";

    // Lấy user đã lưu từ signup
    const storedUserRaw = localStorage.getItem("userAccount");
    const storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : null;

    // TODO: đổi lại đúng đường dẫn trang signup của bạn nếu khác
    const SIGNUP_URL = "/signup-feature/signUpPage.html"; // ví dụ
    const HOME_URL = "/index.html"; // ví dụ

    if (!storedUser) {
      alert("The account does not exist. Please register first!");
      window.location.href = SIGNUP_URL;
      return;
    }

    if (emailInput === storedUser.email && passInput === storedUser.password) {
      alert("Login successful! Welcome back " + storedUser.name);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", storedUser.email); // optional
      window.location.href = HOME_URL;
    } else {
      alert("Incorrect email or password. Please try again!");
    }
  });
});
