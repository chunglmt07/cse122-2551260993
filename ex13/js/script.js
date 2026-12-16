var BASE = "images/";
var oSo = [];
var oHaiCham = [];

function anhSo(n) {
  return BASE + "0" + n + ".gif";
}

function khoiTaoDongHo() {
  var dongHo = document.getElementById("dongho");
  for (var i = 0; i < 8; i++) {
    var img = document.createElement("img");
    if (i === 2 || i === 5) {
      img.src = BASE + "haicham.gif";
      img.alt = ":";
      oHaiCham.push(img);
    } else {
      oSo.push(img);
    }
    dongHo.appendChild(img);
  }
}

function datSo(img, giaTri) {
  var srcMoi = anhSo(giaTri);
  if (img.getAttribute("src") !== srcMoi) {
    img.src = srcMoi;
    img.alt = String(giaTri);
  }
}

function loiChaoTheoBuoi(gio) {
  if (gio >= 5 && gio < 11)  return "Chào buổi sáng";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

function capNhat() {
  var now = new Date();
  var h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();

  var cacSo = [
    Math.floor(h / 10), h % 10,
    Math.floor(m / 10), m % 10,
    Math.floor(s / 10), s % 10
  ];
  for (var i = 0; i < 6; i++) {
    datSo(oSo[i], cacSo[i]);
  }

  var trangThai = (s % 2 !== 0) ? "hidden" : "visible";
  oHaiCham[0].style.visibility = trangThai;
  oHaiCham[1].style.visibility = trangThai;

  document.getElementById("loichao").textContent = loiChaoTheoBuoi(h);
}

khoiTaoDongHo();
capNhat();
setInterval(capNhat, 1000);
