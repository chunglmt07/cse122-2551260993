var ds = document.getElementById("ds-viec");
var counter = document.getElementById("counter");

function capNhatSo() {
  var conLai = ds.querySelectorAll("li:not(.done)").length;
  counter.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

function taoViec(noiDung) {
  var li = document.createElement("li");

  var check = document.createElement("span");
  check.className = "check";
  check.addEventListener("click", function () {
    li.classList.toggle("done");
    check.textContent = li.classList.contains("done") ? "✓" : "";
    capNhatSo();
  });

  var text = document.createElement("span");
  text.className = "text";
  text.textContent = noiDung;
  text.addEventListener("click", function () {
    li.classList.toggle("done");
    check.textContent = li.classList.contains("done") ? "✓" : "";
    capNhatSo();
  });

  var del = document.createElement("button");
  del.className = "del";
  del.textContent = "Xoá";
  del.addEventListener("click", function () {
    ds.removeChild(li);
    capNhatSo();
  });

  li.appendChild(check);
  li.appendChild(text);
  li.appendChild(del);
  ds.appendChild(li);
}

function themViec() {
  var input = document.getElementById("input-viec");
  var val = input.value.trim();
  if (val === "") return;
  taoViec(val);
  input.value = "";
  input.focus();
  capNhatSo();
}

taoViec("Đọc chương HTML5 cơ bản");
taoViec("Làm bài tập CSS Grid");
taoViec("Quay video OBS nộp bài");
capNhatSo();
