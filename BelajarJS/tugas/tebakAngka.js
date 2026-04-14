var chance = 3;
var random = Math.random() * 10;
var jawaban = Math.floor(random) + 1;

while(chance > 0){
    var tebakan = prompt('Tebak angka 1-10 : ');
    
    var hasil = '';
    if(tebakan == jawaban){
        hasil = 'Kamu menebak angka yang benar';
        console.log(hasil)
        break;
    } else if(tebakan < jawaban){
        hasil = 'Tebakan mu lebih rendah dari angka Jawaban';
    } else if(tebakan > jawaban){
        hasil = 'Tebakanmu lebih tinggi dari angka Jawaban';
    } else{
        hasil = 'tebakan tidak valid'
    }

    chance--;
    console.log(hasil + '\nSisa Kesempatan ' + chance);
}

console.log('\nangka jawaban adalah : ' + jawaban)