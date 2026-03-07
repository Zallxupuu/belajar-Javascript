let listMakanan = [
    {nama:'Bakso'},
    {nama:'Seblak'},
    {nama:'Soto'},
    {nama:'Mie Ayam'},
    {nama:'Mie so'},
    {nama:'Sate'},
    {nama:'Rendang'},
    {nama:'Ayam'},
    {nama:'Sapi'},
    {nama:'Kikil'},
]

console.log('List Menu Makanan :')
listMakanan.forEach((i, index)=>{
    console.log((index + 1)+ '.'+ ' ' + i.nama)
})