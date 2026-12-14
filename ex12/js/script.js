var THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

function loiChaoTheoBuoi(gio) {
  if (gio >= 5 && gio < 11)  return "Chào buổi sáng!";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa!";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function inLich() {
  var ngay  = parseInt(document.getElementById("in-ngay").value, 10);
  var thang = parseInt(document.getElementById("in-thang").value, 10);
  var nam   = parseInt(document.getElementById("in-nam").value, 10);

  var d = new Date(nam, thang - 1, ngay);

  document.getElementById("out-nam").textContent   = nam;
  document.getElementById("out-thang").textContent = "Tháng " + (d.getMonth() + 1);
  document.getElementById("out-ngay").textContent  = d.getDate();
  document.getElementById("out-thu").textContent   = THU[d.getDay()];

  var gioHienTai = new Date().getHours();
  document.getElementById("out-chao").textContent = loiChaoTheoBuoi(gioHienTai);
}

document.getElementById("btn-in").addEventListener("click", inLich);
inLich(); 
