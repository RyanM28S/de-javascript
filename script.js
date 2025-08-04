let produto = prompt( "Produtos:") .toLowerCase ();
let quantidade = parseInt(prompt("quantidade:"));
if (produto === "laptop" && quantidade < 8)  {
    alert("Reabastecer"); 
}if (produto === "laptop" && quantidade > 8) {
    alert("Não Precisa reabastecer");
}if (produto === "smartphone" && quantidade < 15)  {
    alert("Reabastecer"); 
}if (produto === "smartphone" && quantidade > 15) {
    alert("Não Precisa reabastecer");
}if (produto === "tv" && quantidade < 20)  {
    alert("Reabastecer"); 
}if (produto === "tv" && quantidade > 20) {
    alert("Não Precisa reabastecer");
}if (produto === "console" && quantidade < 50)  {
    alert("Reabastecer"); 
}if (produto === "console" && quantidade > 50) {
    alert("Não Precisa reabastecer");
}
else if (produto === "outros" && quantidade === 5) {
    alert("Não encontrado");
}