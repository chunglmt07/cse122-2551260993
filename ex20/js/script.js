var anh = document.getElementById("anh");

var HIEU_UNG = {
  "Gray":        { filter: "grayscale(1)" },
  "Xray":        { filter: "invert(1) grayscale(1)" },
  "Invert":      { filter: "invert(1)" },
  "FlipH":       { transform: "scaleX(-1)" },
  "FlipV":       { transform: "scaleY(-1)" },
  "Glow":        { filter: "drop-shadow(0 0 14px #ffd24d) brightness(1.15)" },
  "Shadow":      { filter: "drop-shadow(6px 6px 4px rgba(0,0,0,.7))" },
  "Bold Shadow": { filter: "drop-shadow(10px 10px 2px rgba(0,0,0,.9))" },
  "DropShadow":  { filter: "drop-shadow(4px 8px 10px rgba(0,0,0,.6))" },
  "Blur":        { filter: "blur(3px)" },
  "Wave":        { filter: "url(#wave-filter)" },
  "Mask":        { filter: "opacity(.4) grayscale(1)" },
  "Alpha":       { filter: "opacity(.4)" }
};

var thanhNut = document.getElementById("thanh-nut");
var cacNut = [];

Object.keys(HIEU_UNG).forEach(function (ten) {
  var btn = document.createElement("button");
  btn.textContent = ten;
  btn.addEventListener("click", function () {
    var hu = HIEU_UNG[ten];
    anh.style.filter = hu.filter || "none";
    anh.style.transform = hu.transform || "none";
    cacNut.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
  });
  cacNut.push(btn);
  thanhNut.appendChild(btn);
});

cacNut[0].classList.add("active");
