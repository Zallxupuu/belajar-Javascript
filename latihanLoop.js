let listKelas = ["XIRPL1","XIRPL2","XITKR1","XITKR2"]

for (let a = 0; a <4; a++){
    console.log(listKelas[a])
}
console.log('for')

listKelas.forEach((b)=>{
    console.log(b)
})
console.log('foreach')

listKelas.map((c)=>{
    console.log(c)
})
console.log('map')