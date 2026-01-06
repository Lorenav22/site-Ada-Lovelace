document.getElementById("botao").addEventListener("click", validaformulario)
function validaformulario (){

   if(document.getElementById("nome").value != "" && document.getElementById("email").value != ""){
    alert("Prontinho!Você receberá nossas novidades por email.");
    }else{
        alert("Por favor, preencha os campos nome e email antes de enviar o formulário.");
    } 
}





