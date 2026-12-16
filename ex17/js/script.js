var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function datKetQua(id, ok, text) {
  var input = document.getElementById(id);
  var msg = document.getElementById("msg-" + id);
  input.classList.remove("valid", "invalid");
  input.classList.add(ok ? "valid" : "invalid");
  msg.classList.remove("ok", "err");
  msg.classList.add(ok ? "ok" : "err");
  msg.textContent = (ok ? "✓ " : "✗ ") + text;
  return ok;
}

function ktHoten() {
  var v = document.getElementById("hoten").value.trim();
  return v !== ""
    ? datKetQua("hoten", true, "Hợp lệ")
    : datKetQua("hoten", false, "Vui lòng nhập họ tên");
}
function ktEmail() {
  var v = document.getElementById("email").value.trim();
  return EMAIL_RE.test(v)
    ? datKetQua("email", true, "Hợp lệ")
    : datKetQua("email", false, "Email không hợp lệ (thiếu tên miền)");
}
function ktMatKhau() {
  var v = document.getElementById("matkhau").value;
  return v.length >= 6
    ? datKetQua("matkhau", true, "Hợp lệ")
    : datKetQua("matkhau", false, "Mật khẩu phải có ít nhất 6 ký tự");
}
function ktXacNhan() {
  var v = document.getElementById("xacnhan").value;
  var mk = document.getElementById("matkhau").value;
  return (v !== "" && v === mk)
    ? datKetQua("xacnhan", true, "Hợp lệ")
    : datKetQua("xacnhan", false, "Xác nhận không khớp");
}

document.getElementById("hoten").addEventListener("blur", ktHoten);
document.getElementById("email").addEventListener("blur", ktEmail);
document.getElementById("matkhau").addEventListener("blur", ktMatKhau);
document.getElementById("xacnhan").addEventListener("blur", ktXacNhan);

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var ok = [ktHoten(), ktEmail(), ktMatKhau(), ktXacNhan()].every(Boolean);
  if (ok) {
    alert("Đăng ký thành công!");
  }
});
