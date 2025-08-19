// <16 Vivo?
// 16-17 Stuzzicadenti
// 18-20 Alice
// 21-22 Figurino
// 23-27 Panzerotto
// 28-30 do vuoi arriva?
// 31-40 porco
// 40> palla

//kg/m^2


function dimme(){

    const height = document.getElementById("altezza").value /100;
    const weight = document.getElementById("peso").value;
    const percent = document.getElementById("percent");
    const giudizio = document.getElementById("giudizio");
    let imc, str="";


    imc=(weight/(height*height)).toFixed(2);
    percent.innerHTML = imc + "% de struttu";

    if (imc<15){
        str = "Manco te ss'arconosce. <br> Cena lì ai Pini tutte e sere, e guae se no mmagni tuttu";
    } 
    else if (imc>=15 && imc<19){
        str = "Te sì sciupatu fijittu mia, mo te fa lì strengozzi nonna";
    }
    else if (imc>=19 && imc<=22){
        str = "Stai come 'ncillittu. <br> Du costorelle a la domenica non fonno mae male però";
    } 
    else if (imc>22 && imc<=26){
        str = "Bone e sargicce eh, ma attende a lu colesterolu!";
    } 
    else if (imc>26 && imc<=30){
        str = "Che pollastrellu, da dimane tutti li jorni sulla caprareccia!";
    }
    else if (imc>30 && imc<=40){
        str = "Sì più largu che lungu! <br> L'arrostu te lu poi scorda'";
    }
    else if (imc>40){
        str = "Pollai saggeratu! <br> Mo la porchetta la fo' co te";
    }
    else {
        alert("Svejete la', metti li numeri giusti");
        percent.innerHTML = "";
    }

    giudizio.innerHTML = str;
    console.log(imc)
}

