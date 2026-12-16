var bieuThuc = "";
var elPhep = document.getElementById("pheptinh");
var elKq   = document.getElementById("ketqua");

function hienThi() {

  var dep = bieuThuc.replace(/\*/g, " × ").replace(/\//g, " ÷ ")
                    .replace(/\+/g, " + ").replace(/-/g, " − ");
  elPhep.textContent = dep || " ";
}

function tinh() {
  try {

    var bt = bieuThuc.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
    var kq = Function('"use strict"; return (' + bt + ')')();
    if (kq === undefined || kq === null || isNaN(kq) || !isFinite(kq)) {
      elKq.textContent = "Lỗi";
    } else {
      elKq.textContent = Math.round(kq * 1e8) / 1e8;
    }
  } catch (e) {
    elKq.textContent = "Lỗi";
  }
}

var parenMo = true;
document.querySelectorAll(".ban-phim button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var act = btn.getAttribute("data-act");
    var val = btn.getAttribute("data-val");

    if (act === "clear") {
      bieuThuc = "";
      elKq.textContent = "0";
      hienThi();
      return;
    }
    if (act === "equal") {
      tinh();
      return;
    }
    if (act === "paren") {
      bieuThuc += parenMo ? "(" : ")";
      parenMo = !parenMo;
      hienThi();
      return;
    }
    bieuThuc += val;
    hienThi();
  });
});

hienThi();
