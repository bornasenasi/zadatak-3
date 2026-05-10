import { voznje } from "./VoznePodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: voznje}
}

async function getBySifra(sifra) {
    return {data: voznje.find(v => v.sifra === parseInt(sifra))}
}

// 2/4 Create od CRUD
async function dodaj(voznja){
    if(voznje.length === 0){
        voznja.sifra = 1
    } else {
        voznja.sifra = voznje[voznje.length - 1].sifra + 1
    }
    voznje.push(voznja)
}

// 3/4 Update od CRUD
async function promjeni(sifra, voznja) {
    const index = nadiIndex(sifra)
    voznje[index] = {...voznje[index], ...voznja}
}

function nadiIndex(sifra){
    return voznje.findIndex(v => v.sifra === parseInt(sifra))
}

export default{
    get,
    getBySifra,
    dodaj,
    promjeni
}
