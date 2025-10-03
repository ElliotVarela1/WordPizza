//Menu responsive
var  btnMenuOpen = document.getElementById("btnMenuOpen"),
     btnMenuClose = document.getElementById("btnMenuClose"),
     menuResponsive = document.getElementById("menuBar");
     enlances = document.getElementById("enlaces");


     //Clic para abrir

     btnMenuOpen.addEventListener("click", function () {
        
              menuResponsive.classList.add("active");

     });
      
     //clic para cerrar

     btnMenuClose.addEventListener("click", function() {
        menuResponsive.classList.remove("active");
        
     });

     //Cerrar menu con elementos de enlace
     enlances.addEventListener("click", function () {
        
         menuResponsive.classList.remove("active");

     });
        
       
        
//Slider productos


    var contenedor = document.querySelector('.slider'),
        btnIzquierdo = document.getElementById("btn-izquierda"),
        btnDerecho = document.getElementById("btn-derecha");

        //Evento para el botón derecho
        btnDerecho.addEventListener("click", function() {
            contenedor.scrollLeft += contenedor.offsetWidth;

            
        });

        //Evento para el botón izquierdo
        btnIzquierdo.addEventListener("click", function() {
            contenedor.scrollLeft -= contenedor.offsetWidth;

            
        });

//Validacion formulario        


var formulario = document.getElementById("formulario");

    function validar (e) {
        var inputNombre = document.getElementById("nombre"),
            inputEmail = document.getElementById("email"),
            inputComents = document.getElementById("comentarios"),
            alertSuccess = document.getElementById("alertSucces"),
            alertError = document.getElementById("alertError");

            if (inputNombre.value == 0 || inputEmail.value == 0 || inputComents.value == 0) {
                e.preventDefault();
                alertError.classList.remove("hide");
                alertError.classList.add("show");

                setTimeout(function() {
                    alertError.classList.remove("show");
                    alertError.classList.add("hide");

                    
                }, 2000);
                

                
            }else{
                e.preventDefault();
                alert("Datos enviados");
                inputNombre.value = "";
                inputEmail.value = "";
                inputComents.value = "";

            }

        
    }

//    Eventos del formulario

formulario.addEventListener("submit", validar);


    











        