//control de acceso a planta industrial
const temperaturaSeguraMin = 20;
const temperaturaSeguraMax = 80;
const presionSeguraMin = 30;
const presionSeguraMax = 120;
const horarioApertura = 6;
const horarioCierre = 20;
const personalMinOperar = 50;
let horaActual = 7;
let presionActual = 70;
let verificarPresion = presionActual>=presionSeguraMin&&presionActual<=presionSeguraMax;
let verificarHora = horaActual>=horarioApertura&&horaActual<=horarioCierre;
let temperaturaActual = 60;
let verificarTtemperatura = temperaturaActual>=temperaturaSeguraMin&&temperaturaActual<=temperaturaSeguraMax;
let personasRegistradasHoy = 53;
let verificaPersonal = personasRegistradasHoy>=personalMinOperar;
if(verificarHora){
    console.log('hora correcta para trabajar')
    if(verificarTtemperatura){
        console.log("temperatura dentro de lo normal")
        if(verificarPresion){
            console.log("presion normal")
            if(verificaPersonal){
                console.log('planta lista para operar')
            } else{
                console.log("no cumple con los requerimientos para operar, acceso denegado")
            }
            
        }else{
            console.log('la presion no esta dentro de los limites normales')
        }
    }else{
        console.log("la temperatura no esta dentro de los limites normales")
    }
    } else{
        console.log("no esta dentro de horario laboral, planta cerrada.")
    }

    // sistema de acceso
    let horaSalida = 18;
    let horaActual2 = 6;
    let empleadoAutorizado = true;
    let horaEntrada2 = 8;
    let confirmarHora = horaActual2>=horaEntrada2&&horaActual<=horaSalida;
    
    if(confirmarHora){
      console.log("hora correcta dentro de horario laboral")   
    if(empleadoAutorizado){
      console.log("empleado autorizado")
      console.log("puede ingresar")
    }else{
        console.log("empleado no autorizado")
    }
    }else{
        console.log("hora incorrecta, fuera de horario laboral")

};

//produccion de fabrica
let turno1 = "matutino";
let turno2 = "vespertino";
let turno3 = "nocturno";
 let confirmarTurno = "";
let horaActual3 = 9;
let verificarHora1 = horaActual3>=8&&horaActual3<=5;
let verificarHora2 = horaActual3>=5&&horaActual3<=22;
let verificarHora3 = horaActual3>=22||horaActual3<=8;
let personalMin = 30;
let personalActual = 30;
let maquinasDisponibles = 39;
let maquinasMin = 30;
if(maquinasDisponibles>=maquinasMin){
    console.log("suficientes maquinas para operar")
  if(personalActual>=personalMin){
    console.log("personal suficiente")
if(verificarHora1){
    console.log(turno1)
}else if(verificarHora2){
 console.log(turno2)
}else if(verificarHora3){
console.log(turno3)
}
}else{
    console.log("personal insuficiente")
}
}else{
    console.log("maquinas insuficientes")
};

//

    