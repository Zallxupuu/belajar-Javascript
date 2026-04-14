var ask = true;

while (ask) {
  var p = prompt("pilih : gajah, semut, orang \n");
  var comp = Math.random();

  if (comp < 0.34) {
    comp = "gajah";
  } else if (comp >= 0.34 && comp < 0.67) {
    comp = "semut";
  } else {
    comp = "orang";
  }

  var hasil = "";

  if (p == comp) {
    hasil = "Hasilnya SERI";
  } else if (p == "gajah") {
    hasil = comp == "semut" ? "KALAH" : "MENANG";
  } else if (p == "semut") {
    hasil = comp == "gajah" ? "MENANG" : "KALAH;";
  } else if (p == "orang") {
    hasil = comp == "gajah" ? "KALAH" : "MENANG";
  } else {
    hasil = "Pilihan yang anda masukkan tidak valid";
  }

  console.log(
    "hasilnya " + hasil + "\nKamu pilih " + p + " Komputer pilih " + comp,
  );
  ask = confirm('mmain lagi?')
}
