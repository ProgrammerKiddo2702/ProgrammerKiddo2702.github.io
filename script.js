document.getElementById("botao").addEventListener("click", function() {
	let TextoDigitado = document.getElementById("Input").value;
	
	document.getElementById("texto").innerText = TextoDigitado;
});