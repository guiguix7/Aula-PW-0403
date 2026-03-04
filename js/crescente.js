$(document).ready(function() {
 
    $("#ordenar").click(function() {
 
        let x = parseInt($("#x").val());
        let y = parseInt($("#y").val());
        let z = parseInt($("#z").val());
 
        let valores = [
            { nome: "x", valor: x },
            { nome: "y", valor: y },
            { nome: "z", valor: z }
        ];
 
            valores.sort(function(a, b) {
                return a.valor - b.valor;
            });
 
            let resultado = "A ordem crescente é:<br>";
            resultado += valores[0].nome + " = " + valores[0].valor + ", ";
            resultado += valores[1].nome + " = " + valores[1].valor + ", ";
            resultado += valores[2].nome + " = " + valores[2].valor
 
            $("#resultado").html(resultado);
        });
    
    $("#x").css({
        "font-weight": "bold"
    });

    $("#y").css({
        "font-weight": "bold"
    });

    $("#z").css({
        "font-weight": "bold"
    });
});