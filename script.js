
let expression = "";

function append(value) {
    expression += value;
    document.getElementById("display").value = expression;
}

function clearDisplay() {
    expression = "";
    document.getElementById("display").value = "0";
}

function calculate() {
    try {
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Expression invalide");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Résultat invalide");
        }

        expression = String(result);
        document.getElementById("display").value = expression;
    } catch {
        expression = "";
        document.getElementById("display").value = "Erreur";
    }
}
