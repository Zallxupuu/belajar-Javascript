let hutang = [
    {nama:'sumarni', hutang:200000},
    {nama:'parno', hutang:500000},
    {nama:'supri', hutang:6500000},
    {nama:'joko', hutang:230000},
    {nama:'narno', hutang:200000},
    {nama:'suyat', hutang:2100000},
    {nama:'eja', hutang:205000},
    {nama:'oni', hutang:240000},
    {nama:'ongki', hutang:240000},
    {nama:'jonjon', hutang:2000000},
]

hutang.forEach((i)=>{
    console.log(i.nama + 'Hutang : ' + 'Rp.' + i.hutang)
})