// ----- Loader -----
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const content = document.getElementById("content");

    setTimeout(() => {
        loader.style.display = "none";
        content.style.display = "block";
    }, 1200);
});

// ----- Génération des champs ménages -----
const container = document.getElementById("inputs");
for (let i = 1; i <= 12; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = `M${i}`;
    input.id = `menage${i}`;
    container.appendChild(input);
}

// ----- Répartition des ménages -----
document.getElementById("repartirBtn").addEventListener("click", () => {
    const menages = {};
    for (let i = 1; i <= 12; i++) {
        const val = parseInt(document.getElementById(`menage${i}`).value);
        menages[i] = !isNaN(val) ? val : 0;
    }

    const nb_agents = 3;
    const agents = {};
    const charges = {};

    for (let i = 1; i <= nb_agents; i++) {
        const nom = document.getElementById(`agent${i}`).value.trim() || `Agent ${i}`;
        agents[nom] = [];
        charges[nom] = 0;
    }

    const tries = Object.entries(menages).sort((a, b) => b[1] - a[1]);

    for (const [id, taille] of tries) {
        const agentMoinsCharge = Object.keys(charges).reduce((a, b) =>
            charges[a] < charges[b] ? a : b
        );
        agents[agentMoinsCharge].push(id);
        charges[agentMoinsCharge] += taille;
    }

    let html = "<h3>Résultat de la répartition :</h3>";
    for (const agent in agents) {
        const total = agents[agent].reduce((sum, id) => sum + menages[id], 0);
        html += `<div class="agent-block">
               <h4>${agent}</h4>
               <p>Ménages : [${agents[agent].join(", ")}]</p>
               <p>Total personnes : <b>${total}</b></p>
             </div>`;
    }

    const resultat = document.getElementById("resultat");
    resultat.innerHTML = html;
    resultat.style.display = "block";
    resultat.scrollIntoView({ behavior: "smooth" });
});
