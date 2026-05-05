function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

function showInfo(type) {
  const infoBox = document.getElementById("info-box");

  if (type === "datos") {
    infoBox.innerHTML =
      "Los datos son la base del aprendizaje de la IA. Si los datos contienen desigualdades históricas, el sistema puede aprenderlas y repetirlas.";
  }

  if (type === "diseno") {
    infoBox.innerHTML =
      "El diseño del algoritmo también puede generar sesgos si no se consideran variables sociales, culturales o éticas.";
  }

  if (type === "uso") {
    infoBox.innerHTML =
      "Un mismo sistema de IA puede tener impactos distintos según el contexto donde se use, especialmente en áreas sensibles como trabajo, salud o justicia.";
  }
}

function simulateBias() {
  const value = document.getElementById("dataSelect").value;
  const result = document.getElementById("result");

  if (value === "balanceado") {
    result.innerHTML =
      "Resultado: el algoritmo tiene mayor probabilidad de producir decisiones justas y representativas.";
  } else if (value === "sesgado") {
    result.innerHTML =
      "Resultado: el algoritmo puede repetir patrones de discriminación presentes en la sociedad.";
  } else if (value === "incompleto") {
    result.innerHTML =
      "Resultado: la IA puede tomar decisiones poco confiables porque no cuenta con suficiente información.";
  } else {
    result.innerHTML = "";
  }
}