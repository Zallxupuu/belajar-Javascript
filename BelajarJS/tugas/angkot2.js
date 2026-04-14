var jmlAngkot = 10;
var angkoteroperasi = 6;
var angkot = 1;

while(angkot <= angkoteroperasi) {
    console.log('Angkot No. ' + angkot + ' Beroperasi dengan baik.')
    angkot++;
}

for( angkot = angkoteroperasi + 1; angkot <= jmlAngkot; angkot++) {
    console.log('Angkot No. ' + angkot + ' sedang tidak beroperasi')
}